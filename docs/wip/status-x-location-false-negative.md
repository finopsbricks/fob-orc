# `fob-orc status` reports "Not connected" for valid API-client profiles

## Status: BUG — found 2026-11-11 while testing the fob CLIs on Windows. Also reproduces on the Mac, so it is **not** platform-specific. Not started.
## Priority: P3: `fob-orc status` wrongly says Not connected for API-client profiles; every other command works
## Bet: first-class-cli

```
$ fob-orc status
(using orchestrator credentials from profile 'alex2526')
Status: Not connected
Error:  X-Location header is required
```

(exit code 1)

The credentials are fine. With the same profile, `fob-orc stations list` returns data (EM4, SI2, …).
So `status` gives a **false negative** for anyone using fob-orc as a plain API client.

---

## Cause

`checkConnection()` in `src/index.js` probes the **worker** endpoint:

```js
checkConnection: async () => {
  try {
    await apiGet('/api/worker/poll', { credentials });
```

`/api/worker/poll` needs an `X-Location` header. `authHeaders()` in `src/http.js` only sends it when
`credentials.location` is set:

```js
if (creds.location) headers['X-Location'] = creds.location;
```

and profiles in `~/.fob/fob-orc/config.yml` only have `api_url`, `api_key` and `api_secret`. There's no
`location`, and the CLI has no `--location` flag for `status`. So an API-client profile can never pass this check.

This seems to be left over from when worker-context code lived in this package (see
`fob-cli/docs/wip/split-into-fob-orc-and-fob-worker.md`): polling made sense as a worker health check,
but fob-orc is now the API-client side.

## Fix options

1. **Probe a non-worker endpoint (recommended).** E.g. `GET` stations or lines with `limit=1`, or a
   dedicated `/api/health` / `/api/whoami` if the orchestrator has one (check
   `apps/orchestrator.finopsbricks.com`). That tests reachability and credentials, which is what
   `status` claims to check.
2. Keep the poll probe when `credentials.location` is set, since that's a useful worker-side check,
   and use option 1 otherwise. Have `status` print which check it ran.
3. Add `--location` to `fob-orc status` / a `location:` key on profiles. On its own this is a
   workaround, not a fix: the default must still work without a location.

Also worth considering: `whoami`-style output on success (org name, api_url), like
`fob-zb auth status` / `fob-actual auth status` do. That makes it obvious which profile/environment you hit.

## Test

- Unit: `checkConnection()` with creds lacking `location` must not call `/api/worker/poll` (mock
  `apiGet`).
- Manual: `fob-orc status` with profile `alex2526` → `Status: Connected`.
