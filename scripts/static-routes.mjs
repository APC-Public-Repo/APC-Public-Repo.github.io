// GitHub Pages answers /contact with contact.html and status 200. Without that
// file it serves 404.html: same page, but status 404, so search engines skip it.
// Runs after `vite build` and copies index.html once per known URL.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

const app = readFileSync('src/app/App.tsx', 'utf8');
const research = JSON.parse(readFileSync('src/content/research.json', 'utf8'));

// ponytail: reads the `path: '/x'` lines of PAGES. Export the table from a
// plain module if its format ever stops being this regular.
const paths = [...app.matchAll(/^\s*path: '\/([^']+)',$/gm)].map((m) => m[1]);

if (!paths.includes('contact') || !paths.includes('research')) {
  throw new Error('static-routes: could not read the PAGES paths in App.tsx');
}

const routes = [
  // Bare /research has no content of its own, so it stays a 404.
  ...paths.filter((path) => path !== 'research'),
  ...research.map(({ slug }) => `research/${slug}`),
];

for (const route of routes) {
  const file = `dist/${route}.html`;
  mkdirSync(dirname(file), { recursive: true });
  copyFileSync('dist/index.html', file);
}

console.log(`static-routes: wrote ${routes.join(', ')}`);
