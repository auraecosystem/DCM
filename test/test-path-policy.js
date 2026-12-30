import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { resolveAllowedPath } from '../dist/security/path-policy.js';

const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'aura-dcm-path-policy-'));
const allowed = path.join(temp, 'allowed');
const outside = path.join(temp, 'outside');
await fs.mkdir(allowed);
await fs.mkdir(outside);
await fs.writeFile(path.join(allowed, 'inside.txt'), 'safe');
await fs.writeFile(path.join(outside, 'secret.txt'), 'not allowed');

try {
  const resolved = await resolveAllowedPath(path.join(allowed, 'inside.txt'), [allowed]);
  assert.equal(resolved, await fs.realpath(path.join(allowed, 'inside.txt')));

  const newFile = await resolveAllowedPath(path.join(allowed, 'nested', 'new.txt'), [allowed]);
  assert.equal(newFile, path.join(allowed, 'nested', 'new.txt'));

  await assert.rejects(
    resolveAllowedPath(path.join(outside, 'secret.txt'), [allowed]),
    /outside configured allowed directories/
  );
  await assert.rejects(
    resolveAllowedPath(path.join(allowed, '..', 'outside', 'secret.txt'), [allowed]),
    /outside configured allowed directories/
  );
  await assert.rejects(
    resolveAllowedPath(path.join(allowed, 'missing.txt'), []),
    /no allowed directories/
  );

  const link = path.join(allowed, 'escape-link');
  try {
    await fs.symlink(outside, link, 'dir');
    await assert.rejects(
      resolveAllowedPath(path.join(link, 'secret.txt'), [allowed]),
      /outside configured allowed directories/
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EPERM' &&
        (error as NodeJS.ErrnoException).code !== 'EACCES' &&
        (error as NodeJS.ErrnoException).code !== 'ENOTSUP') {
      throw error;
    }
    console.warn('Symlink test skipped: symlink creation is not permitted on this platform.');
  }

  console.log('Aura DCM path-policy tests passed.');
} finally {
  await fs.rm(temp, { recursive: true, force: true });
}
