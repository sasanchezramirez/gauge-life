/**
 * Resolves a relative CDN asset path (e.g. "pretension.jpeg" or "posts/pretension.jpeg")
 * into a full URL using the `URL_CDN` environment variable.
 * Already-qualified http(s) URLs are returned as-is.
 */
export function resolveCdnUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }

  const baseUrl = import.meta.env.URL_CDN?.trim();
  if (!baseUrl) {
    throw new Error(
      `[gauge-life] Falta la variable de entorno URL_CDN para resolver "${assetPath}". ` +
        'Defínela en .env (local) o en GitHub Actions Variables (CI).'
    );
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const normalizedPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
