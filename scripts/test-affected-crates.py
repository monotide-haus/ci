#!/usr/bin/env python3
"""Unit tests for the affected-crates selection script embedded in .github/workflows/rust.yml."""

import os
import re
import subprocess
import sys
import tempfile
import textwrap
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
RUST_WORKFLOW = REPO_ROOT / ".github" / "workflows" / "rust.yml"


def extract_affected_scripts(workflow_text: str) -> list[str]:
    """Extract the `run:` block of every `id: affected` step in rust.yml without PyYAML."""
    lines = workflow_text.splitlines()
    scripts: list[str] = []
    i = 0
    while i < len(lines):
        if re.match(r"^\s*id:\s*affected\s*$", lines[i]):
            i += 1
            while i < len(lines) and not re.match(r"^\s*run:\s*\|\s*$", lines[i]):
                i += 1
            if i >= len(lines):
                raise AssertionError("Found `id: affected` without `run: |`")
            run_indent = len(lines[i]) - len(lines[i].lstrip(" "))
            i += 1
            body: list[str] = []
            while i < len(lines):
                line = lines[i]
                if line.strip() == "":
                    body.append("")
                    i += 1
                    continue
                indent = len(line) - len(line.lstrip(" "))
                if indent <= run_indent:
                    break
                body.append(line)
                i += 1
            scripts.append(textwrap.dedent("\n".join(body)).strip() + "\n")
        else:
            i += 1
    return scripts


def run_cmd(cmd: list[str], cwd: Path, env: dict[str, str] | None = None) -> subprocess.CompletedProcess[str]:
    res = subprocess.run(cmd, cwd=cwd, env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        raise AssertionError(
            f"Command failed ({res.returncode}): {' '.join(cmd)}\nstdout:\n{res.stdout}\nstderr:\n{res.stderr}"
        )
    return res


def git(cwd: Path, *args: str) -> str:
    env = os.environ.copy()
    env.setdefault("GIT_AUTHOR_NAME", "Test")
    env.setdefault("GIT_AUTHOR_EMAIL", "test@example.com")
    env.setdefault("GIT_COMMITTER_NAME", "Test")
    env.setdefault("GIT_COMMITTER_EMAIL", "test@example.com")
    return run_cmd(["git", *args], cwd=cwd, env=env).stdout.strip()


def write_file(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(textwrap.dedent(content).lstrip("\n"), encoding="utf-8")


def init_workspace(root: Path, ws_rel: str = ".") -> tuple[Path, str]:
    """Create a multi-crate Cargo workspace in a git repo and return (ws_dir, base_sha)."""
    git(root, "init", "-b", "main")
    ws = (root / ws_rel).resolve()

    write_file(
        ws / "Cargo.toml",
        """
        [workspace]
        members = [
            "crates/core",
            "crates/mid",
            "crates/app",
            "crates/test-helper",
            "crates/leaf",
        ]
        resolver = "3"
        """,
    )
    active_tc = run_cmd(["rustup", "show", "active-toolchain"], cwd=root).stdout.split()[0]
    write_file(ws / "rust-toolchain.toml", f'[toolchain]\nchannel = "{active_tc}"\n')
    write_file(ws / ".config/nextest.toml", "[profile.default]\n")
    write_file(ws / "README.md", "# Demo workspace\n")
    write_file(ws / "docs/guide.md", "# Guide\n")
    write_file(ws / "fixtures/shared.json", "{}\n")
    write_file(root / ".github/workflows/ci.yml", "name: CI\n")

    write_file(
        ws / "crates/core/Cargo.toml",
        """
        [package]
        name = "core"
        version = "0.1.0"
        edition = "2021"

        [dev-dependencies]
        test-helper = { path = "../test-helper" }
        """,
    )
    write_file(ws / "crates/core/src/lib.rs", "pub fn core_val() -> u32 { 1 }\n")

    write_file(
        ws / "crates/mid/Cargo.toml",
        """
        [package]
        name = "mid"
        version = "0.1.0"
        edition = "2021"

        [dependencies]
        core = { path = "../core" }
        """,
    )
    write_file(ws / "crates/mid/src/lib.rs", "pub fn mid_val() -> u32 { core::core_val() + 1 }\n")

    write_file(
        ws / "crates/app/Cargo.toml",
        """
        [package]
        name = "app"
        version = "0.1.0"
        edition = "2021"

        [dependencies]
        mid = { path = "../mid" }
        """,
    )
    write_file(ws / "crates/app/src/main.rs", "fn main() { println!(\"{}\", mid::mid_val()); }\n")

    write_file(
        ws / "crates/test-helper/Cargo.toml",
        """
        [package]
        name = "test-helper"
        version = "0.1.0"
        edition = "2021"

        [dependencies]
        core = { path = "../core" }
        """,
    )
    write_file(ws / "crates/test-helper/src/lib.rs", "pub fn helper() -> u32 { core::core_val() }\n")

    write_file(
        ws / "crates/leaf/Cargo.toml",
        """
        [package]
        name = "leaf"
        version = "0.1.0"
        edition = "2021"

        [dev-dependencies]
        test-helper = { path = "../test-helper" }
        """,
    )
    write_file(ws / "crates/leaf/src/lib.rs", "pub fn leaf_val() -> u32 { 42 }\n")
    write_file(ws / "crates/leaf/src/extra.rs", "pub fn extra() -> u32 { 7 }\n")

    # Generate Cargo.lock so Cargo.lock edits can be tested cleanly.
    run_cmd(["cargo", "metadata", "--format-version", "1"], cwd=ws)

    git(root, "add", "-A")
    git(root, "commit", "-m", "initial workspace")
    base_sha = git(root, "rev-parse", "HEAD")
    return ws, base_sha


def eval_script(
    script: str,
    ws: Path,
    *,
    affected_crates: str = "true",
    affected_extra_paths: str = "",
    event_name: str = "pull_request",
    base_sha: str = "",
) -> dict[str, str]:
    with tempfile.NamedTemporaryFile(mode="w+", encoding="utf-8", delete=False) as tf:
        output_file = Path(tf.name)
    try:
        env = os.environ.copy()
        env["AFFECTED_CRATES"] = affected_crates
        env["AFFECTED_EXTRA_PATHS"] = affected_extra_paths
        env["EVENT_NAME"] = event_name
        env["BASE_SHA"] = base_sha
        env["GITHUB_OUTPUT"] = str(output_file)
        run_cmd(["bash", "-c", script], cwd=ws, env=env)
        parsed: dict[str, str] = {}
        for line in output_file.read_text(encoding="utf-8").splitlines():
            if "=" in line:
                k, v = line.split("=", 1)
                parsed[k] = v
        return parsed
    finally:
        output_file.unlink(missing_ok=True)


def run_case(
    script: str,
    root: Path,
    ws: Path,
    base_sha: str,
    name: str,
    mutate,
    expected: dict[str, str],
    *,
    affected_crates: str = "true",
    affected_extra_paths: str = "",
    event_name: str = "pull_request",
) -> None:
    git(root, "checkout", "-B", "pr-test", base_sha)
    mutate()
    git(root, "add", "-A")
    git(root, "commit", "--allow-empty", "-m", name)
    got = eval_script(
        script,
        ws,
        affected_crates=affected_crates,
        affected_extra_paths=affected_extra_paths,
        event_name=event_name,
        base_sha=base_sha,
    )
    for key, val in expected.items():
        if got.get(key) != val:
            raise AssertionError(f"[{name}] expected {key}={val!r}, got {got.get(key)!r} (full: {got})")
    print(f"PASS {name}: {got}")


def main() -> int:
    workflow_text = RUST_WORKFLOW.read_text(encoding="utf-8")
    scripts = extract_affected_scripts(workflow_text)
    assert len(scripts) == 2, f"Expected 2 `id: affected` steps (rust and nextest), found {len(scripts)}"
    assert scripts[0] == scripts[1], "The `id: affected` scripts in `rust` and `nextest` jobs have drifted!"
    script = scripts[0]
    print("PASS rust and nextest affected-crates scripts match")

    with tempfile.TemporaryDirectory(prefix="rust-affected-test-") as td:
        root = Path(td) / "repo"
        root.mkdir()
        ws, base_sha = init_workspace(root)

        run_case(
            script, root, ws, base_sha,
            "disabled flag runs full workspace",
            lambda: write_file(ws / "crates/leaf/src/lib.rs", "pub fn leaf_val() -> u32 { 43 }\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
            affected_crates="false",
        )

        run_case(
            script, root, ws, base_sha,
            "push event runs full workspace",
            lambda: write_file(ws / "crates/leaf/src/lib.rs", "pub fn leaf_val() -> u32 { 44 }\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
            event_name="push",
        )

        run_case(
            script, root, ws, base_sha,
            "leaf lib crate change selects only leaf",
            lambda: write_file(ws / "crates/leaf/src/lib.rs", "pub fn leaf_val() -> u32 { 45 }\n"),
            {"mode": "packages", "packages": "leaf", "doc-packages": "leaf"},
        )

        run_case(
            script, root, ws, base_sha,
            "binary-only leaf crate skips doctests cleanly",
            lambda: write_file(ws / "crates/app/src/main.rs", "fn main() { println!(\"hi\"); }\n"),
            {"mode": "packages", "packages": "app", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "shared lib change selects lib plus reverse deps",
            lambda: write_file(ws / "crates/mid/src/lib.rs", "pub fn mid_val() -> u32 { core::core_val() + 2 }\n"),
            {"mode": "packages", "packages": "app mid", "doc-packages": "mid"},
        )

        run_case(
            script, root, ws, base_sha,
            "dev-dependency crate selects direct dev dependents without propagating through them",
            lambda: write_file(ws / "crates/test-helper/src/lib.rs", "pub fn helper() -> u32 { 99 }\n"),
            {"mode": "packages", "packages": "core leaf test-helper", "doc-packages": "core leaf test-helper"},
        )

        run_case(
            script, root, ws, base_sha,
            "root lib affecting all crates collapses to workspace mode",
            lambda: write_file(ws / "crates/core/src/lib.rs", "pub fn core_val() -> u32 { 2 }\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "Cargo.toml change forces full workspace",
            lambda: (ws / "Cargo.toml").write_text((ws / "Cargo.toml").read_text() + "\n# comment\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "Cargo.lock change forces full workspace",
            lambda: (ws / "Cargo.lock").write_text((ws / "Cargo.lock").read_text() + "\n# lock\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "rust-toolchain.toml change forces full workspace",
            lambda: (ws / "rust-toolchain.toml").write_text((ws / "rust-toolchain.toml").read_text() + "# updated\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            ".config/nextest.toml change forces full workspace",
            lambda: write_file(ws / ".config/nextest.toml", "[profile.default]\nretries = 1\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            ".github/workflows change forces full workspace",
            lambda: write_file(root / ".github/workflows/ci.yml", "name: CI updated\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "non-crate shared fixture file forces full workspace",
            lambda: write_file(ws / "fixtures/shared.json", '{"a": 1}\n'),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "unmapped markdown file falls back to full workspace",
            lambda: write_file(ws / "docs/guide.md", "# Updated guide\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
        )

        run_case(
            script, root, ws, base_sha,
            "extra path mapping scopes docs change to mapped crate",
            lambda: write_file(ws / "docs/guide.md", "# Mapped guide\n"),
            {"mode": "packages", "packages": "leaf", "doc-packages": "leaf"},
            affected_extra_paths="docs/**=leaf",
        )

        run_case(
            script, root, ws, base_sha,
            "extra path mapping includes reverse dependents",
            lambda: write_file(ws / "fixtures/shared.json", '{"mapped": true}\n'),
            {"mode": "packages", "packages": "app mid", "doc-packages": "mid"},
            affected_extra_paths="fixtures/**=mid",
        )

        run_case(
            script, root, ws, base_sha,
            "unknown crate in extra path mapping falls back to workspace",
            lambda: write_file(ws / "docs/guide.md", "# Unknown crate\n"),
            {"mode": "workspace", "packages": "", "doc-packages": ""},
            affected_extra_paths="docs/**=no-such-crate",
        )

        run_case(
            script, root, ws, base_sha,
            "pure license metadata selects no crates",
            lambda: write_file(ws / "LICENSE", "MIT\n"),
            {"mode": "none", "packages": "", "doc-packages": ""},
        )

        def mutate_leaf_and_license() -> None:
            write_file(ws / "crates/leaf/src/lib.rs", "pub fn leaf_val() -> u32 { 46 }\n")
            write_file(ws / "LICENSE", "Apache-2.0\n")

        run_case(
            script, root, ws, base_sha,
            "leaf crate plus license keeps narrow crate selection",
            mutate_leaf_and_license,
            {"mode": "packages", "packages": "leaf", "doc-packages": "leaf"},
        )
        run_case(
            script, root, ws, base_sha,
            "moving file between crates affects both source and destination",
            lambda: git(root, "mv", "crates/leaf/src/extra.rs", "crates/mid/src/extra.rs"),
            {"mode": "packages", "packages": "app leaf mid", "doc-packages": "leaf mid"},
        )

        # Simulate GitHub pull_request merge ref checked out with fetch-depth: 2.
        git(root, "checkout", "-B", "pr-branch", base_sha)
        write_file(ws / "crates/leaf/src/lib.rs", "pub fn leaf_val() -> u32 { 77 }\n")
        git(root, "add", "-A")
        git(root, "commit", "-m", "pr leaf edit")

        git(root, "checkout", "main")
        write_file(ws / "README.md", "# Main moved forward\n")
        git(root, "add", "-A")
        git(root, "commit", "-m", "main doc commit")

        git(root, "checkout", "-B", "pr-merge", "main")
        git(root, "merge", "--no-ff", "pr-branch", "-m", "Merge pr-branch into main")

        shallow = Path(td) / "shallow"
        run_cmd(["git", "clone", "--depth=2", "--branch", "pr-merge", f"file://{root}", str(shallow)], cwd=Path(td))
        got = eval_script(script, shallow, base_sha="")
        assert got == {"mode": "packages", "packages": "leaf", "doc-packages": "leaf"}, f"shallow merge mismatch: {got}"
        print(f"PASS shallow depth=2 PR merge commit selects exact PR crate: {got}")

        # Subdirectory workspace ignores edits outside working-directory.
        sub_root = Path(td) / "monorepo"
        sub_root.mkdir()
        sub_ws, sub_base = init_workspace(sub_root, ws_rel="services/rust")
        run_case(
            script, sub_root, sub_ws, sub_base,
            "subdirectory workspace ignores changes outside workspace",
            lambda: write_file(sub_root / "apps/web/index.ts", "export const x = 1;\n"),
            {"mode": "none", "packages": "", "doc-packages": ""},
        )

        # Verify the `cargo test --doc` step skips binary-only workspaces cleanly instead of failing with exit 101.
        doc_lines: list[str] = []
        wf_lines = workflow_text.splitlines()
        for idx, line in enumerate(wf_lines):
            if re.match(r"^\s*-\s+name:\s+cargo test --doc\s*$", line):
                j = idx + 1
                while j < len(wf_lines) and not re.match(r"^\s*run:\s*\|\s*$", wf_lines[j]):
                    j += 1
                run_indent = len(wf_lines[j]) - len(wf_lines[j].lstrip(" "))
                j += 1
                while j < len(wf_lines):
                    cur = wf_lines[j]
                    if cur.strip() == "":
                        doc_lines.append("")
                    elif len(cur) - len(cur.lstrip(" ")) <= run_indent:
                        break
                    else:
                        doc_lines.append(cur)
                    j += 1
                break
        assert doc_lines, "Could not find `cargo test --doc` step in rust.yml"
        doc_script = textwrap.dedent("\n".join(doc_lines)).strip() + "\n"

        bin_ws = Path(td) / "bin-only"
        bin_ws.mkdir()
        write_file(
            bin_ws / "Cargo.toml",
            '[package]\nname = "cli-only"\nversion = "0.1.0"\nedition = "2021"\n',
        )
        write_file(bin_ws / "src/main.rs", "fn main() {}\n")
        doc_env = os.environ.copy()
        doc_env.update({"AFFECTED_MODE": "workspace", "DOC_PACKAGES": "", "FEATURES": ""})
        res = run_cmd(["bash", "-c", doc_script], cwd=bin_ws, env=doc_env)
        assert "skipping" in res.stdout, f"expected bin-only workspace doctest skip message, got: {res.stdout!r}"
        print("PASS cargo test --doc skips binary-only workspace cleanly")

    print("All affected-crates unit tests passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
