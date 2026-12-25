# cli-design

| ID | 규칙 |
| --- | --- |
| CMD-2 | Actions are verbs. |
| CMD-11 | The allowed verb set is written down and tested. |
| OPT-1 | Within a collection (and across all root operations as one scope), an argument name has one value type, one `repeatable` setting, one `cli.valueName` placeholder and one meaning; only `required`, `default` and a subset of a shared `enum` may differ. Shared arguments (`tree.arguments`), `boolean` switches and `cli.count` arguments keep one meaning and shape tool-wide. Across collections an argument name MAY mean different things when each collection gives it a distinct `cli.valueName` placeholder; the same name and placeholder keep one value type and meaning across every collection. |
| OPT-10 | No short aliases (`cli.short`) beyond `-h` and `-V` unless the letter is in the repo's `shortAllowed` list, and every accepted short flag is declared in `cli.short` (unique per operation, never on a positional operand, never `h` or `V`). |
| OPT-12 | Placeholders (value names) come from one JSONL vocabulary file (`vocabulary.file` ending in `.jsonl`), one JSON object `{id, valueName?, concept}` per line. |
