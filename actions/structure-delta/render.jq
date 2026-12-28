# The comment body from the two `structure-counts/1` files, as delta.sh passes them: the marker, one hidden line with
# the numbers for machines, what could not be read, and the table. A side that could not be read is never a number.

def valid_count:
  type == "object" and (.id | type) == "string" and .id != "" and (.title | type) == "string"
  and (.count | type) == "number" and (.of == null or (.of | type) == "number")
  and (.better == "lower" or .better == "higher");

# {counts} of one file, or {unread: why}
def side($raw; $found):
  if $found != "true" then {unread: "파일이 없어요"}
  else [$raw | fromjson?] as $docs
  | if $docs == [] then {unread: "JSON이 아니에요"}
    else $docs[0]
    | if type != "object" or .schema != "structure-counts/1" then {unread: "`schema`가 `structure-counts/1`이 아니에요"}
      elif (.counts | type) != "array" then {unread: "`counts`가 목록이 아니에요"}
      elif all(.counts[]; valid_count) | not then {unread: "`counts`에 모양이 다른 항목이 있어요"}
      elif (.counts | map(.id) | length != (unique | length)) then {unread: "`counts`에 같은 `id`가 두 번 있어요"}
      else {counts}
      end
    end
  end;

def by_id: (.counts // []) | map({key: .id, value: .}) | from_entries;
def number: if . == null then null elif .of == null then {count} else {count, of} end;

def cell($unread):
  if $unread then "못 읽음" elif . == null then "없음" elif .of == null then "\(.count)" else "\(.count)/\(.of)" end;

def difference:
  if .before == null or .after == null then "-"
  else (.after.count - .before.count) as $d
  | if $d == 0 then "0 그대로"
    else (if $d > 0 then "+\($d)" else "\($d)" end)
      + (if ($d < 0) == (.better == "lower") then " 나아짐" else " 나빠짐" end)
    end
  end;

def in_a_cell: gsub("\\|"; "\\|") | gsub("[\r\n]+"; " ") | gsub("<"; "&lt;");

side($before_raw; $before_found) as $before
| side($after_raw; $after_found) as $after
| ($before | by_id) as $old
| ($after | by_id) as $new
# the order of the head's file, then what only the base has
| [($after.counts // [])[].id, (($before.counts // [])[].id | select($new[.] == null))]
| map(. as $id | ($new[$id] // $old[$id]) as $named
    | {id: $id, title: $named.title, better: $named.better, before: ($old[$id] | number), after: ($new[$id] | number)})
| . as $counts
| ({before: $before.unread, after: $after.unread} | with_entries(select(.value))) as $unread
| ({before: $before_sha, after: $after_sha, counts: $counts} + (if $unread == {} then {} else {unread: $unread} end)
    # nothing in a title can close the HTML comment early
    | tojson | gsub("<"; "\\u003c") | gsub(">"; "\\u003e") | gsub("--"; "\\u002d\\u002d")) as $data
| "<!-- structure-delta -->",
  "<!-- structure-delta/1 \($data) -->",
  "",
  ($before.unread // empty | "앞의 수를 읽지 못했어요. \(.).", ""),
  ($after.unread // empty | "뒤의 수를 읽지 못했어요. \(.).", ""),
  if $counts == [] then empty
  else "| 무엇 | 앞 | 뒤 | 차이 |",
    "|---|---|---|---|",
    ($counts[]
      | "| \(.title | in_a_cell) | \(.before | cell($before.unread)) | \(.after | cell($after.unread)) | \(difference) |")
  end
