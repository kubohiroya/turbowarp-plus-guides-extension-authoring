// SPDX-License-Identifier: MPL-2.0
const {syncAppVersionLabels} = await import('./app-version-labels.ts');
await syncAppVersionLabels();
await import('./build-talk-lessons.ts');
const {buildAll} = await import('./build-dsl-lessons.ts');
await buildAll();
// The English page must offer the English extension file. The shared generator keeps relative links as they are.
const {readFile, writeFile} = await import('node:fs/promises');
const page = new URL('../docs/en/index.html', import.meta.url), html = await readFile(page, 'utf8');
const japanese = 'href="../examples/greeting-extension.js"';
if (!html.includes(japanese)) throw new Error('The English page no longer links to the greeting extension');
await writeFile(page, html.replaceAll(japanese, 'href="examples/greeting-extension.js"'));
