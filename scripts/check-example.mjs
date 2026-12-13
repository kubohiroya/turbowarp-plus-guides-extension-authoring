// SPDX-License-Identifier: MPL-2.0
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
let extension;
const delays = [];
vm.runInNewContext(await readFile(new URL('../docs/examples/greeting-extension.js', import.meta.url), 'utf8'), {
  Scratch: {BlockType: {REPORTER: 'reporter', COMMAND: 'command'}, ArgumentType: {STRING: 'string', NUMBER: 'number'},
    Cast: {toString: String, toNumber: value => Number(value) || 0}, extensions: {register(value) {assert.equal(extension, undefined); extension = value;}}},
  setTimeout(callback, milliseconds) {delays.push(milliseconds); callback();}
});
for (const spec of extension.getInfo().blocks) assert.equal(typeof extension[spec.opcode], 'function');
assert.equal(extension.greet({NAME: 'モコ'}), 'モコさん');
assert.equal(extension.greet({NAME: ''}), 'さん'); assert.equal(extension.greet({NAME: 123}), '123さん');
assert.equal(extension.nextCount(), 1); assert.equal(extension.nextCount(), 2); assert.equal(extension.readCount(), 2);
extension.resetCount(); assert.equal(extension.readCount(), 0);
assert.equal(await extension.greetLater({NAME: 'プラ', SECONDS: -1}), 'プラさん');
assert.equal(await extension.greetLater({NAME: 'モコ', SECONDS: 99}), 'モコさん');
assert.deepEqual(delays, [0, 2000]);
console.log('Extension example: declaration, inputs, explicit state reset and finite async delay passed.');
