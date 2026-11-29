# Project map

Only when the user asks for a map, a diagram or "how the project fits together". A sweep never builds one on its own.

## Steps

1. A plan must exist (`vmd plan --level full` for the whole project). A sweep is not needed: without one, the map shows the structure only, with every module grey (not reviewed).
2. What each file does comes from short summaries. Get them one of two ways:
   - during a sweep: plan with `--map`, and every finder writes them (a few hundred extra output tokens per unit);
   - after a sweep, or without one: `vmd run --role mapper`, a read-only pass. Its `roles` entry defaults to the cheap `claude-fast` model.
   Without summaries, the map still shows modules, dependencies, HTTP calls, coverage and defects.
3. `vmd map` (add `--depth N` to choose how deep a directory counts as a module). It asks no model: it reads the plan, the ledger, the code (syntax trees and imports where a parser is available, a text scan elsewhere, and route patterns), the merged findings and the summaries, and writes:
   - `.vmd/MAP.md`: a Mermaid diagram (renders on GitHub and in most editors) and tables of modules, dependencies, HTTP calls, external systems, defects and files;
   - `.vmd/model.json`: the same map as data, in the format below;
   - `.vmd/map.dot`: for Graphviz (`dot -Tsvg .vmd/map.dot -o map.svg`).
4. Show the user the diagram and the main points: the modules with confirmed high or medium defects, the defects that cross modules, the modules not fully reviewed. Repeat the limits below; do not present the map as complete where it is not.
5. If the user wants another kind of picture (an architecture poster, a data-flow or sequence diagram, an interactive page), hand `.vmd/model.json` to the diagram tool or skill they use. Keep its facts; do not add modules or connections the map does not hold, unless you mark them as your reading of the code.

## Format of `.vmd/model.json` (`vibemaster-debug.map`, version 1)

| Key | What it holds |
|---|---|
| `format`, `version`, `tool`, `generated`, `project`, `level`, `head`, `module_depth` | identification; `project` is the folder name only |
| `modules[]` | `id` (directory), `files[]` (`path`, `lines`, `lang`, `units`, `purpose`, `provides`, `external`), `lines`, `languages`, `coverage` (`reviewed`, `deferred`, `missing` lines), `confirmed` (counts by severity), `open` (claims not confirmed or rejected), `state` (`high`, `medium`, `low`, `clean`, `unreviewed`) |
| `edges[]` | `from`, `to`, `kind` (`code` or `http`), `weight`; for `code`: `symbols`, `imported` (the symbols resolved through an import), `files`, `confidence`: `import` (every symbol resolved), `mixed`, `symbol-match` (by name only), `weak` (only method calls on objects of unknown class; not drawn in the diagram); for `http`: `prefix`, `client`, `server`, `confidence: "pattern"` |
| `analysis` | `engines` (files read by `python-ast`, `tree-sitter`, `text`), `unparsed` (Python files that did not parse), `dynamic` (files and lines with run-time lookups), `tree_sitter_missing` (languages a grammar would read better) |
| `specs[]` | specification files found (OpenAPI, protobuf, GraphQL, AsyncAPI) |
| `external[]` | `kind` (database, http, queue, file, env, cache, device, process, other), `name`, `used_by` (files), from the summaries |
| `defects[]` | `id`, `severity`, `verdict`, `module`, `file`, `line`, `title`, `path` (the modules its trace passes through) |
| `summaries` | how many files have a summary |
| `limits[]` | what the map cannot see, in words; show them with the map |

## Limits

- Code edges marked `import` are exact: an import, or the class of an object the code states, leads to the definition. That needs a parsed file: every Python file, and other languages when the user installed the Tree-sitter grammar. All other edges are matches by name and can be wrong. No engine follows values at run time: dynamic calls, dependency injection, reflection and generated names are missed; the map lists the files that use run-time lookups. The `limits` in `model.json` say which engines read this project.
- HTTP edges are found by route and call patterns of common frameworks, by path prefix. Queues, gRPC and generated clients need spec files or the summaries.
- External systems come only from the summaries.
- The map covers the files of the plan.
