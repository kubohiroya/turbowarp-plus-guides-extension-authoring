// SPDX-License-Identifier: MPL-2.0
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const infos = [];
// 英語版は、文字だけが違う同じ拡張です。
for (const [file, suffix] of [['../docs/examples/greeting-extension.js', 'さん'], ['../docs/en/examples/greeting-extension.js', '!']]) {
let extension;
const delays = [];
vm.runInNewContext(await readFile(new URL(file, import.meta.url), 'utf8'), {
  Scratch: {BlockType: {REPORTER: 'reporter', COMMAND: 'command'}, ArgumentType: {STRING: 'string', NUMBER: 'number'},
    Cast: {toString: String, toNumber: value => Number(value) || 0}, extensions: {register(value) {assert.equal(extension, undefined); extension = value;}}},
  setTimeout(callback, milliseconds) {delays.push(milliseconds); callback();}
});
for (const spec of extension.getInfo().blocks) assert.equal(typeof extension[spec.opcode], 'function');
assert.equal(extension.greet({NAME: 'モコ'}), 'モコ' + suffix);
assert.equal(extension.greet({NAME: ''}), suffix); assert.equal(extension.greet({NAME: 123}), '123' + suffix);
assert.equal(extension.nextCount(), 1); assert.equal(extension.nextCount(), 2); assert.equal(extension.readCount(), 2);
extension.resetCount(); assert.equal(extension.readCount(), 0);
assert.equal(await extension.greetLater({NAME: 'プラ', SECONDS: -1}), 'プラ' + suffix);
assert.equal(await extension.greetLater({NAME: 'モコ', SECONDS: 99}), 'モコ' + suffix);
assert.deepEqual(delays, [0, 2000]);
infos.push(JSON.stringify([extension.getInfo().id, extension.getInfo().blocks.map(b => [b.opcode, b.blockType, Object.entries(b.arguments ?? {}).map(([name, a]) => [name, a.type])])]));
}
assert.equal(infos[0], infos[1], 'both languages declare the same blocks');
console.log('Extension example: declaration, inputs, explicit state reset and finite async delay passed.');
