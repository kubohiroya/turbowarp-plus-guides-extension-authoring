// SPDX-License-Identifier: MPL-2.0
// Copyright 2026 Hiroya Kubo
(function (Scratch) {
  'use strict';

  class PuraMokoLesson {
    constructor() {
      this.count = 0;
    }
    getInfo() {
      return {
        id: 'puramokolesson',
        name: 'プラとモコのあいさつ',
        color1: '#6266df',
        blocks: [
          {
            opcode: 'greet',
            blockType: Scratch.BlockType.REPORTER,
            text: '[NAME] にあいさつ',
            arguments: {
              NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'モコ'}
            }
          },
          {
            opcode: 'greetLater',
            blockType: Scratch.BlockType.REPORTER,
            text: '[SECONDS] 秒後に [NAME] にあいさつ',
            arguments: {
              SECONDS: {type: Scratch.ArgumentType.NUMBER, defaultValue: 1},
              NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'プラ'}
            }
          },
          {opcode: 'nextCount', blockType: Scratch.BlockType.REPORTER, text: 'あいさつの回数を1増やして返す'},
          {opcode: 'readCount', blockType: Scratch.BlockType.REPORTER, text: 'あいさつの回数'},
          {opcode: 'resetCount', blockType: Scratch.BlockType.COMMAND, text: 'あいさつの回数を0にする'}
        ]
      };
    }

    greet(args) {
      return Scratch.Cast.toString(args.NAME) + 'さん';
    }

    nextCount() { this.count += 1; return this.count; }
    readCount() { return this.count; }
    resetCount() { this.count = 0; }

    greetLater(args) {
      // This finite teaching example does not perform external work or claim timer cancellation.
      const seconds = Math.max(0, Math.min(2, Scratch.Cast.toNumber(args.SECONDS)));
      const message = this.greet(args);
      return new Promise(resolve => setTimeout(() => resolve(message), seconds * 1000));
    }
  }

  Scratch.extensions.register(new PuraMokoLesson());
})(Scratch);
