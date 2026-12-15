# Station Calls Go to the API's /processes Routes

The Orchestrator API still names a station a "process". Only the client's names say "station".

- Station CRUD, `run` and tags call `/api/v1/processes/*`.
- `archive` and `unarchive` call `/api/v1/stations/*`.

Every endpoint is defined once, in `src/resources/`. The CLI and the library both call it, so the
two cannot drift.
