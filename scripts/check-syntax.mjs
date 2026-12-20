import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const directories = ['src', 'test'];
const files = [];
for (const directory of directories) {
  const entries = await readdir(directory, { withFileTypes: true });
  files.push(...entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.js'))
    .map((entry) => join(directory, entry.name)));
}
files.sort();
if (files.length === 0) {
  throw new Error('No JavaScript source or test files found');
}
const result = spawnSync(process.execPath, ['--check', ...files], { stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
