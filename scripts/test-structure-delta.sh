#!/usr/bin/env bash
# actions/structure-delta against a fake `gh`: the table of each pair in fixtures/structure-delta/, when it writes and
# where, and that nothing turns the job red. Needs jq.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
fail=0

# The calls delta.sh makes. $FAKE holds the comments of the pull request and, as empty files, what goes wrong.
mkdir "$tmp/bin"
cat >"$tmp/bin/gh" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
shift # api
method=GET filter=. path= body=
while [ $# -gt 0 ]; do
  case $1 in
    --paginate) ;;
    -X) method=$2 && shift ;;
    --jq) filter=$2 && shift ;;
    -F) body=${2#body=@} && shift && [ "$method" != GET ] || method=POST ;;
    *) path=$1 ;;
  esac
  shift
done
echo "$method $path" >>"$FAKE/calls"
fails() { [ ! -e "$FAKE/$1" ] || { echo "gh: $2" >&2 && exit 1; }; }
case "$method $path" in
  "GET "*/compare/*) fails compare-fails 'Server Error (HTTP 500)' && echo '{"merge_base_commit":{"sha":"mergebase"}}' | jq -r "$filter" ;;
  "GET "*/comments*) fails list-fails 'Server Error (HTTP 500)' && jq -r "$filter" "$FAKE/comments.json" ;;
  *) fails read-only 'Resource not accessible by integration (HTTP 403)' && cp "$body" "$FAKE/written" ;;
esac
EOF
chmod +x "$tmp/bin/gh"

# new <name>: a pull request without comments
new() {
  dir=$tmp/$1
  mkdir "$dir"
  echo '[]' >"$dir/comments.json"
  touch "$dir/calls" "$dir/output" "$dir/summary"
}

# run [VAR=value ...]: a large pull request in report mode, unless the variables say otherwise
run() {
  local got=0
  env PATH="$tmp/bin:$PATH" FAKE="$dir" GITHUB_OUTPUT="$dir/output" GITHUB_STEP_SUMMARY="$dir/summary" \
    MODE=report EVENT=pull_request REPO=o/r NUMBER=7 CHANGED=100 ADDED=0 DELETED=0 MIN_FILES=100 MIN_LINES=5000 \
    BASE_SHA=base HEAD_SHA=head BEFORE_SHA=1111111 AFTER_SHA=2222222 \
    BEFORE_FILE=fixtures/structure-delta/better/before.json AFTER_FILE=fixtures/structure-delta/better/after.json \
    "$@" bash actions/structure-delta/delta.sh >"$dir/log" 2>&1 || got=$?
  [ "$got" = 0 ] || bad "exit $got"
}

bad() {
  echo "::error::structure-delta ${dir##*/}: $1" >&2
  cat "$dir/log" >&2
  fail=1
}

# comment <user type> <author association> <body>: the one comment the pull request has
comment() {
  jq -n --arg type "$1" --arg association "$2" --arg body "$3" \
    '[{id: 42, user: {type: $type}, author_association: $association, body: $body}]' >"$dir/comments.json"
}

calls() { paste -sd ';' "$dir/calls"; }
list='GET repos/o/r/issues/7/comments?per_page=100'
created="$list;POST repos/o/r/issues/7/comments"
edited="$list;PATCH repos/o/r/issues/comments/42"
is() { [ "$2" = "$3" ] || bad "$1: got '$2', expected '$3'"; }

# ---- the table, one directory per case; a file the case leaves out is a file that was not counted
for fixture in fixtures/structure-delta/*/; do
  new "table-$(basename "$fixture")"
  run BEFORE_FILE="${fixture}before.json" AFTER_FILE="${fixture}after.json"
  diff -u "${fixture}expected.md" "$dir/summary" || bad "the table differs from ${fixture}expected.md"
  diff -u "${fixture}expected.md" "$dir/written" || bad "the comment differs from the summary"
  # what a machine reads back from the one hidden line
  sed -n 's/^<!-- structure-delta\/1 \(.*\) -->$/\1/p' "$dir/written" | jq -e '.before == "1111111" and (.counts | type) == "array"' >/dev/null ||
    bad "the hidden line is not one line of JSON"
done

# ---- one comment
new first
run
is calls "$(calls)" "$created"

new again
comment Bot NONE '<!-- structure-delta -->
old'
run CHANGED=1 ADDED=4999 DELETED=1
is calls "$(calls)" "$edited"

new planted-by-an-outsider
comment User NONE '<!-- structure-delta -->
mine'
run
is calls "$(calls)" "$created"

new shrunk
comment Bot NONE '<!-- structure-delta -->
old'
run CHANGED=1
is calls "$(calls)" "$edited"

new small
run CHANGED=99 ADDED=4998 DELETED=1
is calls "$(calls)" "$list"
[ ! -s "$dir/summary" ] || bad "a small pull request got a summary"
grep -q 'nothing to do' "$dir/log" || bad "the log does not say that nothing is done"

# ---- what goes wrong stays green
new read-only
touch "$dir/read-only"
run
[ -s "$dir/summary" ] || bad "no summary without the permission to comment"
is notices "$(grep -c '^::notice::' "$dir/log")" 1
is warnings "$(grep -c '^::warning::' "$dir/log" || true)" 0

new comments-unreadable
touch "$dir/list-fails"
run
is calls "$(calls)" "$list"
[ -s "$dir/summary" ] || bad "no summary when the comments cannot be read"
grep -q '^::warning::' "$dir/log" || bad "no warning"

new push
run EVENT=push NUMBER= CHANGED= ADDED= DELETED=
is calls "$(calls)" ""

# ---- mode: size
output() { sed -n "s/^$1=//p" "$dir/output" | tail -n 1; }

new size-large
run MODE=size
is large "$(output large)" true
is before-sha "$(output before-sha)" mergebase
is after-sha "$(output after-sha)" head
is calls "$(calls)" 'GET repos/o/r/compare/base...head?per_page=1&page=2'

new size-small
run MODE=size CHANGED=1
is large "$(output large)" false
is calls "$(calls)" "$list"

new size-shrunk
comment Bot NONE '<!-- structure-delta -->
old'
run MODE=size CHANGED=1
is large "$(output large)" true

new size-no-merge-base
touch "$dir/compare-fails"
run MODE=size
is large "$(output large)" false
grep -q '^::warning::' "$dir/log" || bad "no warning"

exit "$fail"
