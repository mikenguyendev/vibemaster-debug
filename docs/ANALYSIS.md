# How the code is read: syntax trees, imports, and what is still a guess

A finder that owns 400 lines needs to know what those lines call in other files and who calls them. `vmd plan` works that out for every unit (the cross-file context in each packet), and `vmd map` draws the same links as a diagram. Up to 0.4 both came from a text scan: a regular expression found definitions, and any word spelled like one counted as a use. Since 0.5 the code is parsed.

## Three engines

| Engine | Languages | Needs | What it knows |
|---|---|---|---|
| `python-ast` | Python | nothing: the standard `ast` module | definitions, imports (absolute, relative, aliased, re-exported through `__init__.py`), the class of an object where the code states it, base classes |
| `tree-sitter` | JavaScript, TypeScript, TSX, Go, Rust, Java, Ruby, PHP, C#, C, C++ | optional packages, see below | definitions from the grammar, no matches in comments or strings; imports resolved for JavaScript/TypeScript (`import`, `require`) and Go (package paths) |
| `text` | everything else, and any file the two above cannot parse | nothing | the scan of 0.4: definitions by pattern, uses by spelling |

`vmd plan` prints which engine read how many files, and `.vmd/plan.json` holds the same under `analysis`.

## What "resolved" means

Every link from one file to another carries how it was found:

- **`import`**: the file imports the name, and the import leads to the file that defines it. For Python this also covers a method call on an object whose class the code states: `x = Order(...)`, `self.store = Store()`, a parameter annotated `order: Order` (also `Optional[Order]`, `Order | None`, `"Order"`), `self.method()`, and a method inherited from a base class in another file. These links are exact.
- **`name`**: no import explains the name, and at most three places in the project define it. This is all a text-scanned file can give. In a Python file it happens only for a bare name that the file neither defines nor imports, or whose import could mean more than one file.
- **`attr`**: a method call on an object whose class the code does not state (`thing.save()` where `thing` is an unannotated parameter), matched by the method's name alone. The weakest kind. Names that every string, list, dict or file also has (`join`, `append`, `read`, ...) are never matched this way, and neither is a plain attribute read.

Finder packets list `import` entries first and mark the other two as `(by name)` and `(method name only)`. On the map, a module-to-module edge made only of `attr` links is marked `weak`: it is listed in the table and left out of the diagram.

## Measured: text scan against syntax trees

One corpus, both engines, same machine. The corpus is ten packages of the CPython 3.9 standard library copied into one folder (`asyncio`, `concurrent`, `email`, `http`, `importlib`, `json`, `logging`, `unittest`, `urllib`, `xml`): 127 files, 60,868 lines, 198 units. Their real dependencies on each other are known and documented, which makes wrong edges easy to see.

| | Text scan (`"syntax": "text"`, the 0.4 behaviour) | Syntax trees (0.5 default) |
|---|---|---|
| Edges between the 10 packages on the map | 87 of 90 possible | 17 drawn, each backed by an import; 15 more marked `weak` and not drawn |
| "Uses" entries in finder packets | 4,519, all by name | 1,450: 798 resolved through imports, 652 method-name matches listed last |
| "Used by" entries | 3,324, all by name | 1,773: 1,230 resolved, 543 method-name matches |
| Files flagged for run-time lookups | not detected | 39 |
| Time for `vmd plan` | about 0.9 s | about 1.0 s |

The text scan connected nearly every package to every other one, because words such as `name`, `join`, `replace` and `extend` are defined somewhere and used everywhere. The 17 edges the syntax trees draw are the ones the packages really have (for example `http` uses `email`, `urllib` uses `http`, `logging` uses `http`, `json` and `urllib`, `xml` uses `urllib`).

What this does not show: recall of defects. It measures how exact the context is, not whether a finder then finds more bugs with it. That needs sweeps of real projects (see [BENCHMARKS.md](BENCHMARKS.md)).

To repeat it: copy those ten folders from your Python's `Lib` directory into an empty folder, run `vmd init`, then `vmd plan --level full` and `vmd map` once as is and once with `"syntax": "text"` in `.vmd/config.json`. Count `via` in the `context` of `.vmd/plan.json` and `confidence` in `.vmd/model.json`. The figures move a little with the Python version.

## Tree-sitter (optional)

Python needs nothing. For the other languages, install the parser library and the grammar of each language you have:

```
pip install tree-sitter tree-sitter-javascript tree-sitter-typescript tree-sitter-go
```

Grammars vmd knows: `tree-sitter-javascript`, `tree-sitter-typescript` (also TSX), `tree-sitter-go`, `tree-sitter-rust`, `tree-sitter-java`, `tree-sitter-ruby`, `tree-sitter-php`, `tree-sitter-c-sharp`, `tree-sitter-c`, `tree-sitter-cpp`. They are the grammar packages published by the Tree-sitter project: compiled parsers inside the package, nothing fetched when vmd runs. Install them for the Python that runs `vmd.py`. When a grammar is missing, `vmd plan` names the languages that would gain from one and scans those files as text; nothing fails.

Tested with tree-sitter 0.27 and the grammar versions current in November 2026, on Python 3.14. The code also accepts the older `Parser()` / `set_language()` form, which was not run.

## What no engine here does

- **No type inference beyond what the code states.** `thing.save()` with an unannotated `thing` stays a guess. A language server (LSP) or a type checker would know more; vmd does not start one.
- **No run-time behaviour.** `getattr(obj, name)()`, `importlib.import_module(name)`, `eval`, `require(variable)`, dependency-injection containers, plugin registries and decorators that register handlers are invisible. Python files that use the first group are listed (`analysis.dynamic` in the plan and the model, "Run-time lookups" on the map) so a reader knows where links can be missing.
- **Import resolution only for Python, JavaScript/TypeScript and Go.** Rust, Java, Ruby, PHP, C# and C/C++ get exact definitions and comment-free uses from Tree-sitter, and are then matched by name.
- **TypeScript path aliases** are resolved only when the alias tail names exactly one file (`@/lib/store` and one `lib/store.ts`); `tsconfig.json` is not read.
- **A Python file that does not parse** with the Python running vmd (newer syntax, Python 2) is scanned as text and reported. Run vmd with a Python at least as new as the project's.
- **HTTP routes and client calls** (contract units, dotted arrows on the map) are still found by patterns, as before.

To compare or to fall back, set `"syntax": "text"` in `.vmd/config.json`.
