#!/usr/bin/env bash
# The structure numbers of a large pull request, shown on it. Reads the environment action.yml sets. `MODE=size` answers
# whether there is anything to count; `MODE=report` writes the table from the two counted files. The numbers are shown,
# never a gate: every way out is exit 0 and a failure of its own is a warning. Needs gh and jq.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

warn() { echo "::warning::structure-delta: $1"; }
answer() { echo "$1=$2" >>"$GITHUB_OUTPUT"; }
# of the last `gh` call, whose stderr went to $tmp/err
reason() { tail -n 1 "$tmp/err"; }
refused() { grep -q 'Resource not accessible' "$tmp/err"; }

# Sets `comment` to the id of the comment an earlier run left, or to nothing. Someone from outside cannot plant one: only
# a bot's comment, or one of a person who already belongs to the repository, counts. Sets `lookup` when it cannot tell.
comment=""
lookup=ok
find_comment() {
  local ids
  if ids=$(gh api --paginate "repos/$REPO/issues/$NUMBER/comments?per_page=100" --jq '.[]
      | select((.body | startswith("<!-- structure-delta -->"))
        and (.user.type == "Bot" or (.author_association | IN("OWNER", "MEMBER", "COLLABORATOR"))))
      | .id' 2>"$tmp/err"); then
    comment=${ids%%$'\n'*}
  elif refused; then
    lookup=refused
  else
    lookup=failed
    warn "PR의 댓글을 읽지 못했어요: $(reason)"
  fi
}

nothing_to_do() {
  echo "$CHANGED files and $((ADDED + DELETED)) lines changed, under min-files=$MIN_FILES and min-lines=$MIN_LINES, and no comment to keep current: nothing to do"
  exit 0
}

[ "$MODE" != size ] || answer large false
case $MODE in
  size | report) ;;
  *)
    warn "mode는 size나 report여야 해요: $MODE"
    exit 0
    ;;
esac
if [ "$EVENT" != pull_request ]; then
  echo "not a pull request ($EVENT): nothing to do"
  exit 0
fi
if ! [[ "$MIN_FILES" =~ ^[0-9]+$ && "$MIN_LINES" =~ ^[0-9]+$ ]]; then
  warn "min-files와 min-lines는 0 이상의 정수여야 해요"
  exit 0
fi
large=false
if [ "$CHANGED" -ge "$MIN_FILES" ] || [ $((ADDED + DELETED)) -ge "$MIN_LINES" ]; then
  large=true
fi

if [ "$MODE" = size ]; then
  # a pull request that shrank below both limits is still counted while it carries the comment
  if [ "$large" = false ]; then
    find_comment
    [ -n "$comment" ] || nothing_to_do
  fi
  # page 2 carries the merge base without the diff of the whole pull request
  if ! base=$(gh api "repos/$REPO/compare/$BASE_SHA...$HEAD_SHA?per_page=1&page=2" --jq .merge_base_commit.sha 2>"$tmp/err"); then
    warn "머지 기준 커밋을 찾지 못해서 이번에는 세지 않아요: $(reason)"
    exit 0
  fi
  answer before-sha "$base"
  answer after-sha "$HEAD_SHA"
  answer large true
  echo "count $base (before) and $HEAD_SHA (after)"
  exit 0
fi

if [ -z "$BEFORE_SHA" ] || [ -z "$AFTER_SHA" ]; then
  warn "before-sha와 after-sha가 있어야 해요"
  exit 0
fi
find_comment
[ "$large" = true ] || [ -n "$comment" ] || nothing_to_do

files=()
for name in before after; do
  path=$BEFORE_FILE
  [ "$name" = before ] || path=$AFTER_FILE
  if [ -f "$path" ]; then
    files+=(--rawfile "${name}_raw" "$path" --arg "${name}_found" true)
  else
    files+=(--arg "${name}_raw" "" --arg "${name}_found" false)
  fi
done
jq -rn "${files[@]}" --arg before_sha "$BEFORE_SHA" --arg after_sha "$AFTER_SHA" -f "$here/render.jq" >"$tmp/body.md"
cat "$tmp/body.md" >>"$GITHUB_STEP_SUMMARY"

summary_only() { echo "::notice::PR 댓글을 쓸 권한이 없어서 구조의 수는 job summary에만 남겼어요."; }
case $lookup in
  refused)
    summary_only
    exit 0
    ;;
  # writing without knowing of an earlier comment could leave a second one
  failed) exit 0 ;;
esac
if [ -n "$comment" ]; then
  to=(-X PATCH "repos/$REPO/issues/comments/$comment")
else
  to=("repos/$REPO/issues/$NUMBER/comments")
fi
if ! gh api "${to[@]}" -F "body=@$tmp/body.md" >/dev/null 2>"$tmp/err"; then
  if refused; then
    summary_only
  else
    warn "PR에 댓글을 쓰지 못했어요: $(reason)"
  fi
fi
