import fs from 'node:fs/promises';
import path from 'node:path';

function isWithin(candidate: string, root: string): boolean {
  const relative = path.relative(root, candidate);
  return relative === '' || (
    relative !== '..' &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

/**
 * Resolve a requested path through its nearest existing ancestor and enforce
 * containment against canonical, existing allowed roots.
 *
 * Application-level checks cannot eliminate filesystem TOCTOU races. Sensitive
 * deployments must also use operating-system permissions or sandbox controls.
 */
export async function resolveAllowedPath(
  requestedPath: string,
  allowedRoots: string[],
  cwd: string = process.cwd()
): Promise<string> {
  if (typeof requestedPath !== 'string' || requestedPath.trim() === '') {
    throw new Error('A non-empty filesystem path is required.');
  }
  if (!Array.isArray(allowedRoots) || allowedRoots.length === 0) {
    throw new Error('Filesystem access denied: no allowed directories are configured.');
  }

  const home = process.env.HOME ?? process.env.USERPROFILE ?? cwd;
  const expanded = requestedPath === '~' || requestedPath.startsWith('~/')
    ? path.join(home, requestedPath.slice(1))
    : requestedPath;
  const absolute = path.resolve(cwd, expanded);

  const canonicalRoots: string[] = [];
  for (const root of allowedRoots) {
    if (typeof root !== 'string' || root.trim() === '') continue;
    try {
      canonicalRoots.push(await fs.realpath(path.resolve(cwd, root)));
    } catch {
      // Invalid or missing roots grant no access.
    }
  }
  if (canonicalRoots.length === 0) {
    throw new Error('Filesystem access denied: no configured allowed directory exists.');
  }

  let resolvedTarget: string;
  try {
    resolvedTarget = await fs.realpath(absolute);
  } catch {
    try {
      const targetInfo = await fs.lstat(absolute);
      if (targetInfo.isSymbolicLink()) {
        throw new Error('Filesystem access denied: unresolved symbolic links are not permitted.');
      }
    } catch (lstatError) {
      if (lstatError instanceof Error && lstatError.message.includes('unresolved symbolic links')) {
        throw lstatError;
      }
    }
    let ancestor = path.dirname(absolute);
    const suffix: string[] = [path.basename(absolute)];
    while (true) {
      try {
        const canonicalAncestor = await fs.realpath(ancestor);
        resolvedTarget = path.resolve(canonicalAncestor, ...suffix);
        break;
      } catch {
        const parent = path.dirname(ancestor);
        if (parent === ancestor) {
          throw new Error('Filesystem access denied: no existing ancestor could be resolved.');
        }
        suffix.unshift(path.basename(ancestor));
        ancestor = parent;
      }
    }
  }

  if (!canonicalRoots.some(root => isWithin(resolvedTarget, root))) {
    throw new Error(`Path is outside configured allowed directories: ${requestedPath}`);
  }
  return resolvedTarget;
}
