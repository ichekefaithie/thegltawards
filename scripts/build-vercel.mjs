import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
const source = readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const match = source.match(/const HTML=("(?:\\.|[^"\\])*");/);
if (!match) throw new Error('Worker HTML not found');
const html = JSON.parse(match[1]);
if (!html.includes('id="admin-workspace"') || !html.includes('/api/state')) throw new Error('Unexpected frontend source');
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/index.html', import.meta.url), html);
console.log('GLT Awards frontend built successfully');

copyFileSync(new URL('../public/awards-preview.jpg', import.meta.url), new URL('../dist/awards-preview.jpg', import.meta.url));
