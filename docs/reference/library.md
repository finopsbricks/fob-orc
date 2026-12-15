# fob-orc Is Also a JavaScript Client for the Orchestrator API

Import the client in a worker or a script. The CLI is built on it. Every command and option of
the CLI: `fob-orc <resource> <action> --help`.

```js
import { fobOrc } from '@finopsbricks/fob-orc';

const orc = fobOrc({ api_key, api_secret });   // api_url and location optional
const { data: stations } = await orc.stations.list({ tag: 'daily' });
const station = await orc.stations.get(id);
const { work_record_id } = await orc.stations.run(id, { overrides: { dry_run: true } });
await orc.workRecords.cancel(wrId);
```

## Credentials

- `api_key` and `api_secret` are required.
- `api_url` (an origin) overrides the hosted default.
- `location` is sent as the `X-Location` header.
- The client never reads `process.env`. For several orgs, make one client per org.

## Namespaces

| Namespace | Methods |
|---|---|
| `orc.lines` | `list`, `getAll`, `get`, `create`, `update`, `delete` |
| `orc.stations` | `list`, `getAll`, `get`, `create`, `update`, `delete`, `archive`, `unarchive`, `run`, `getTags`, `setTags` |
| `orc.workRecords` | `list`, `getAll`, `get`, `activity`, `cancel`, `getTags`, `setTags` |
| `orc.tags` | `list`, `create`, `update`, `delete`, `resolveNames`, `ensure` |
| `orc.supportingDocs` | `get`, `downloadStream` |
| `orc.workerSessions` | `list`, `getAll`, `get` |
| `orc.checkConnection()` | Probes the worker-poll endpoint. Returns `{ connected, status?, error? }` and never throws |

## Return Shapes

- `list` returns `{ data, page_context }`.
- `getAll` returns a flat array.
- A single-record call returns the record, unwrapped.
- A failed call throws `ApiError`.
