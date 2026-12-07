/**
 * Remark plugin that rewrites Markdown image URLs prefixed with `cdn:`
 * (e.g. `![Alt](cdn:docs/25-vision/medellin-high-visibility.png)`)
 * using the `URL_CDN` environment variable at build time.
 */
export function remarkCdnImages(cdnBaseUrl) {
  const trimmed = typeof cdnBaseUrl === 'string' ? cdnBaseUrl.trim() : '';
  const normalizedBase = trimmed ? (trimmed.endsWith('/') ? trimmed : `${trimmed}/`) : '';

  return function transformer(tree) {
    function visit(node) {
      if (node.type === 'image' && typeof node.url === 'string' && node.url.startsWith('cdn:')) {
        if (!normalizedBase) {
          throw new Error(
            `[gauge-life] Falta la variable de entorno URL_CDN para resolver "${node.url}". ` +
              'Defínela en .env (local) o en GitHub Actions Variables (CI).'
          );
        }
        const assetPath = node.url.slice('cdn:'.length).replace(/^\/+/, '');
        node.url = `${normalizedBase}${assetPath}`;
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          visit(child);
        }
      }
    }

    visit(tree);
  };
}
