# fob-orc

> **Deprecated.** The FinOpsBricks Orchestrator (orchestrator.finopsbricks.com) was shut down on
> 2026-12-16, so fob-orc no longer works: every command exits with an error. Its work moved to the
> Assembly Line Orchestrator (orchestrator.assemblyline.sh). Use its CLI and client,
> [`@assemblyline/al-orc`](https://www.npmjs.com/package/@assemblyline/al-orc):
> `npm install -g @assemblyline/al-orc`. The rest of this README describes fob-orc as it was.

The command line and JavaScript client for the [FinOpsBricks Orchestrator](https://orchestrator.finopsbricks.com):
pull and push station and line definitions, run stations, and follow work records, tags and
documents. Import the same client in a worker.

```bash
npm install -g @finopsbricks/fob-orc
```

Docs: [finopsbricks.com/docs/workers](https://finopsbricks.com/docs/workers) · For LLMs: [llms.txt](https://finopsbricks.com/llms.txt)

## Example

Save an Orchestrator API key as a profile, then sync a worker repo's stations and run one:

```bash
fob-orc config profiles add acme --api-url https://orchestrator.finopsbricks.com \
  --api-key 'YOUR_API_KEY' --api-secret 'YOUR_API_SECRET'
fob-orc stations pull --all
fob-orc stations run IN1
```

## Docs

- Stations, lines and syncing them with fob-orc: [Stations and lines](https://finopsbricks.com/docs/workers/stations-and-lines).
- Every command and option: `fob-orc <resource> <action> --help`.
- Use it from Node: [docs/reference/library.md](https://github.com/finopsbricks/fob-orc/blob/main/docs/reference/library.md).
- How it works inside: [docs/architecture/](https://github.com/finopsbricks/fob-orc/tree/main/docs/architecture).
- Changes: [CHANGELOG.md](https://github.com/finopsbricks/fob-orc/blob/main/CHANGELOG.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues as described in [SECURITY.md](SECURITY.md).

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
