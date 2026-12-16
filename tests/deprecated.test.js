import { describe, it, expect } from '@jest/globals';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const bin = join(dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'cli.js');

describe('deprecation', () => {
  it('refuses a command and names the replacement CLI', () => {
    const res = spawnSync('node', [bin, 'stations', 'list'], { encoding: 'utf8' });
    expect(res.status).toBe(1);
    expect(res.stdout).toBe('');
    expect(res.stderr).toContain('fob-orc is deprecated');
    expect(res.stderr).toContain('npm install -g @assemblyline/al-orc');
  });
});
