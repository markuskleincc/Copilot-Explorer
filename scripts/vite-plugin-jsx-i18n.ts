import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizePath, type Plugin } from 'vite';

const projectRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const appRoot = normalizePath(path.join(projectRoot, 'src'));
const wrapperFile = normalizePath(
  path.join(projectRoot, 'src', 'i18n', 'jsxRuntime.ts')
);

export function jsxI18nPlugin(): Plugin {
  return {
    name: 'jsx-i18n-runtime',
    enforce: 'pre',
    resolveId(source, importer) {
      if (
        source !== 'react/jsx-runtime' &&
        source !== 'react/jsx-dev-runtime'
      ) {
        return null;
      }
      if (!importer) {
        return null;
      }
      const importerPath = normalizePath(importer).split('?')[0];
      if (!importerPath.startsWith(`${appRoot}/`)) {
        return null;
      }
      if (importerPath === wrapperFile) {
        return null;
      }
      return wrapperFile;
    },
  };
}
