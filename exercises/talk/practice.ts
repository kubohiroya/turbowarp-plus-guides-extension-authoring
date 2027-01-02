// SPDX-License-Identifier: MPL-2.0
import {SpriteBuilder, block, named} from '@kubohiroya/turbowarp-plus-guides-template/src/talk-sprite-builder.mjs';
export function createPractice(unit: string, title: string) {
    const b = new SpriteBuilder('extension-authoring-' + unit, title);
    b.variable('入力', 'モコ'); b.variable('比較用の結果', ''); b.variable('試した回数');
    // Named blocks let lesson lines point at them: {block: key}.
    b.stack([named('key', b.key('g')), b.set('比較用の結果', block('operator_join', {STRING1: b.read('入力'), STRING2: 'さん'})), b.say(b.read('比較用の結果'))]);
    b.stack([named('count', b.key('c')), b.change('試した回数', 1)], 30, 268);
    b.stack([named('reset', b.key('r')), b.set('試した回数', 0)], 416, 268);
    b.note('これは標準ブロックで期待値を確かめる比較用コードです。JavaScript拡張は自動で読み込みません。詳しい手順から greeting-extension.js の内容を確認して読み込み、追加されたreporterと比べてください。',
        {x: 30, y: 420, width: 710, height: 176});
    return {target: b.target, check: {key: 'g', variables: {'比較用の結果': 'モコさん'}}};
}
