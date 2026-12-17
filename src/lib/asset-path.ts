/** Prefix public asset paths when deployed under GitHub Pages (/rmf). */
export function assetPath(path: string): string {
  const basePath = process.env.NODE_ENV === "production" ? "/rmf" : "";
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
