# Sample map

The map of the seeded example, built after the [sample run](../sample-run/) sweep:

```bash
vmd run --role mapper     # 4 units, Haiku 5.5 through the `claude-fast` entry: USD 0.025, about 15 s
vmd map                   # no model: MAP.md, model.json, map.dot
```

- [`MAP.md`](MAP.md): the Mermaid diagram (GitHub draws it) and the tables of modules, dependencies, HTTP calls, external systems, defects and files.
- [`model.json`](model.json): the same map as data, format `vibemaster-debug.map` version 1 ([description](../../../skills/vibemaster-debug/references/map.md)).
- [`map.dot`](map.dot): `dot -Tsvg map.dot -o map.svg`.
- `out/`, `logs/`: what the mapper agents wrote and reported.

Six of the 13 defects cross a module on this map, including the two seeded ones that cross a boundary: `api → pricing` (tax in percent used as a fraction) and `web → api` (the page reads a field the API does not send).
