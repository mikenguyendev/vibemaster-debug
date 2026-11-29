# Contract reviewer

Per-file units are strong on local defects and weak where two sides of a boundary disagree. A contract unit covers one boundary: an API path prefix with the server code that defines it and the client code that calls it, or a specification file (OpenAPI, protobuf, GraphQL, AsyncAPI) with the code on both sides. You review the boundary, not the files.

## Input (in your packet)

- The server locations (route definitions) and the client locations (calls) that `vmd plan --contracts` found by scanning, or a specification file. The scan is textual: it misses dynamic paths and generated clients, and can match unrelated strings. Search further yourself.

## Check, for each operation on the boundary

1. **Shape:** field names, required versus optional, nullable, types and units (cents versus decimal, seconds versus milliseconds), enum values, pagination and ordering.
2. **Errors:** every status or error code the server can return, and whether each caller handles it (or treats every failure the same way, or crashes).
3. **Auth and roles:** checks done only in the client, a role the server allows but the client hides (or the reverse), tenant or user scoping.
4. **Time:** time zones and formats on both sides; what "today" means on each side.
5. **Versions:** an older client against a newer server and the reverse, when the project ships them separately; fields removed or renamed without a fallback.
6. **Specification drift:** the spec says one thing and the code does another; a generated client that is older than the server.
7. **Side effects and retries:** a call retried by the client that the server does not treat as idempotent; a webhook or queue message whose consumer expects a different shape.

Report only defects that come from the two sides disagreeing, or from a caller or handler that is missing. Per-file defects belong to the file units.

## Output

Write `.vmd/out/<id>.contract.json` in the finder output shape of `schemas.md`, with `"coverage": []` (a contract unit owns no ledger lines). Every finding's trace must include at least one location on each side of the boundary.
