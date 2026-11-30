import type {Figure} from '../scripts/visual.ts';

export const figures = {
  "first": {title: "実装を置く場所", type: "compare",
    cards: [["作品の中", "定義ブロックで再利用"], ["拡張のファイル", "新しい処理を登録"], ["パレット", "使えるブロックが増える"]]},
  "contract": {title: "表示と実行の対応", type: "flow",
    cards: [["getInfo()", "id は puramokolesson"], ["opcode: greet", "ブロックと処理をつなぐ"], ["greet(args)", "呼び出されたとき動く"]]},
  "arguments": {title: "入力を渡す道筋", type: "flow",
    cards: [["[NAME]", "ブロックの入力欄"], ["args.NAME", "実装が受け取る値"], ["名前 +「さん」", "呼び出し元へ返す"]]},
  "state": {title: "値が残る範囲", type: "compare",
    cards: [["今回の呼び出し", "引数だけで計算"], ["拡張の動作中", "this.count を更新"], ["開き直した後", "保存したデータを確認"]]},
  "async": {title: "待機中の結果", type: "branch",
    cards: [["処理を開始", "Promise を返す"], ["成功したとき", "結果を返す"], ["失敗したとき", "エラーの扱いを決める"]]},
  "share": {title: "変更後の確認", type: "flow",
    cards: [["練習用の作品", "拡張を読み込む"], ["見えるか確認", "ブロックと入力欄"], ["動くか確認", "既存作品も開いて試す"]]},
} satisfies Record<string, Figure>;
