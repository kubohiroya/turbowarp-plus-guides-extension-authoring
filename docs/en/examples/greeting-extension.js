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
        name: 'Greetings from Pura and Moko',
        color1: '#6266df',
        blocks: [
          {
            opcode: 'greet',
            blockType: Scratch.BlockType.REPORTER,
            text: 'say hi to [NAME]',
            arguments: {
              NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'Moko'}
            }
          },
          {
            opcode: 'greetLater',
            blockType: Scratch.BlockType.REPORTER,
            text: 'after [SECONDS] seconds say hi to [NAME]',
            arguments: {
              SECONDS: {type: Scratch.ArgumentType.NUMBER, defaultValue: 1},
              NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'Pura'}
            }
          },
          {opcode: 'nextCount', blockType: Scratch.BlockType.REPORTER, text: 'add 1 to greeting count and return it'},
          {opcode: 'readCount', blockType: Scratch.BlockType.REPORTER, text: 'greeting count'},
          {opcode: 'resetCount', blockType: Scratch.BlockType.COMMAND, text: 'set greeting count to 0'}
        ]
      };
    }

    greet(args) {
      return Scratch.Cast.toString(args.NAME) + '!';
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
