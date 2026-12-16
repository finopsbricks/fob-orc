#!/usr/bin/env node
import { hideBin } from 'yargs/helpers';
import { run } from '../src/cli/index.js';

// The FinOpsBricks Orchestrator was shut down on 2026-12-16, so every command would fail.
// Refuse commands with the replacement's name; --help and --version still work.
const args = hideBin(process.argv);
if (!args.includes('--help') && !args.includes('--version')) {
  console.error(
    'Error: fob-orc is deprecated. The FinOpsBricks Orchestrator (orchestrator.finopsbricks.com) ' +
      'was shut down on 2026-12-16; its work moved to the Assembly Line Orchestrator ' +
      '(orchestrator.assemblyline.sh). Use its CLI: npm install -g @assemblyline/al-orc',
  );
  process.exit(1);
}

run(args);
