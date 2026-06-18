/**
 * Resolves image paths correctly whether the site is:
 * - Opened locally via file:// (base: './')
 * - Deployed to a custom domain root (base: '/')
 * - Deployed to GitHub Pages subpath (base: '/repo/')
 *
 * Usage: img('/images/my-image.jpg')
 */
export function img(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : base + '/';
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return cleanBase + cleanPath;
}
