# Terminal Output Uses the format.js Helpers

Every command formats its terminal output with the helpers in `src/cli/utils/format.js`, not
inline. `tests/cli/format.test.js` covers them. The general rules (stdout for data, `--json`)
are in [engineering-standards: Output Formatting](https://github.com/alexjv89/engineering-standards/blob/main/cli/output-formatting.md).
These are the ones this CLI adds.

## Timestamps

- Print a timestamp with `formatDate()`, never `toISOString()` or a raw `Date`.
- The output is in the operator's local timezone. The Orchestrator returns UTC; the logs and
  files an operator compares against are local.
- Name the zone once per table or block, in the header: `CREATED (${localTzLabel()})`. Never
  per row.
- A duration uses `formatDuration()`.

## Empty Values

An empty value is the em-dash `'—'`. `formatDate`, `formatDuration` and `truncate` return it
already, so `|| '—'` is needed only for plain fields.

## Free Text

Pass unbounded text (errors, titles, descriptions) through `truncate(value, max)`. It collapses
whitespace first, so a newline cannot break a table row.

## Tables and Lists

- `formatTable(headers, rows)`, with no options object. Headers are UPPERCASE.
- A list prints the table, a blank line, then `Total: N <things>`, then
  `formatPaginationHint(page_context)`. The hint prints nothing on a single page. Without it,
  a truncated page reads as the whole set.
- An empty list prints `No <things> found`, with no period, and returns.
- `--json` prints the raw array, before the empty check, with nothing added.

## Detail Views

- Structure with `formatHeader` and `formatSection`. Fields with `formatField(label, value, 14)`.
- Order: identity, then timestamps, then nested sections.
- A nested section's empty case takes a period: `No tasks.`

## Advisory Lines

Prefix an advisory line with `!  ` after a blank line, and indent its continuation lines by
three spaces. Say what to do, not only what is wrong.
