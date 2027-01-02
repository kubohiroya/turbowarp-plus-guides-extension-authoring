// SPDX-License-Identifier: MPL-2.0
// 「操作した後」の図の定義。描くのは `npm run figures:results`（共通テンプレート）。
const extension={extension:'docs/examples/greeting-extension.js',extensionId:'puramokolesson'};
const value=(t,k,input,b)=>{t.blocks[k].inputs[input]=[3,b,[10,'']];t.blocks[b].parent=k;return t.mark(b)};
const greet=(t,name)=>t.make('puramokolesson_greet',{NAME:[1,[10,name]]});
/** 拡張のブロックを「言う」に入れ、Gの帽子につなぐ。 */
const say=(t,project,b)=>{project.targets[1].visible=true;t.remove(t.blocks.key.next);const k=t.blocks.key.next;value(t,k,'MESSAGE',b);return [{script:'key'}]};
export const settings={sandbox:'iframe'};
export const results={
 'extension-authoring-first':{'practice-0':{expect:{'比較用の結果':'モコさん'},caption:'Gのかたまりを実行した後：比較用の結果は「モコさん」',alt:'「入力」と「さん」をつないで「比較用の結果」に入れるかたまりと、実行後の変数。入力はモコ、比較用の結果はモコさん。',show:['入力','比較用の結果'],
  edit(t){t.mark(t.find('operator_join'));return [{script:'key'}]},do:[['key','g'],['wait',300],['snap','Gを実行した後']]},
  'practice-3':{...extension,expect:{},says:['モコさん'],caption:'拡張のブロックを「言う」に入れた結果：標準の比較例と同じ「モコさん」',alt:'「モコにあいさつ」ブロックが「言う」の中に入り、赤い枠で囲まれている。ステージの星が「モコさん」と言っている。',show:[],stage:true,
  edit:(t,p)=>say(t,p,greet(t,'モコ')),do:[['key','g'],['wait',400],['snap','Gを実行した後']]}},
 'extension-authoring-contract':{'practice-2':{...extension,expect:{},says:['プラさん'],caption:'「プラ」を入れた結果：「プラさん」',alt:'「プラにあいさつ」ブロックが赤い枠で囲まれている。ステージの星が「プラさん」と言っている。',show:[],stage:true,
  edit:(t,p)=>say(t,p,greet(t,'プラ')),do:[['key','g'],['wait',400],['snap','Gを実行した後']]}},
 'extension-authoring-arguments':{'practice-1':{expect:{'比較用の結果':'123さん'},caption:'三つの入力の結果：モコさん・さん・123さん',alt:'入力がモコのとき比較用の結果はモコさん。入力が空欄のとき、さん。入力が123のとき、123さん。',show:['入力','比較用の結果'],
  do:[['key','g'],['wait',300],['snap','入力がモコ'],['set',['入力','']],['key','g'],['wait',300],['snap','入力が空欄'],['set',['入力','123']],['key','g'],['wait',300],['snap','入力が123']]}},
 'extension-authoring-state':{'practice-0':{expect:{'試した回数':2},caption:'Rを一回、Cを二回実行した後：試した回数は2',alt:'Rの直後は試した回数が0。Cを二回実行した後は2。',show:['試した回数'],
  edit(t){t.mark('reset');t.mark('count');return [{script:'reset'},{script:'count'}]},do:[['key','r'],['wait',300],['snap','Rを実行した後'],['key','c'],['wait',300],['key','c'],['wait',300],['snap','続けてCを二回実行した後']]},
  'practice-2':{...extension,expect:{'比較用の結果':2},caption:'拡張のブロックの結果：増やすと1、2。読むだけなら2のまま',alt:'Rに「あいさつの回数を0にする」、Cに「あいさつの回数を1増やして返す」、Gに「あいさつの回数」を入れた三つのかたまり。結果は、増やすたびに1、2となり、読んだときは2のまま。',show:['比較用の結果'],
  edit(t){t.remove(t.blocks.reset.next);t.mark(t.after('reset',t.make('puramokolesson_resetCount')));
   const c=t.blocks.count.next;t.remove(c);const field={VARIABLE:t.variable('比較用の結果')};
   value(t,t.after('count',t.make('data_setvariableto',{},field)),'VALUE',t.make('puramokolesson_nextCount'));
   const g=t.blocks.key.next;t.remove(t.blocks[g].next);value(t,g,'VALUE',t.make('puramokolesson_readCount'));
   return [{script:'reset'},{script:'count'},{script:'key'}]},
  do:[['key','r'],['wait',300],['key','c'],['wait',300],['snap','Rの後、Cを一回'],['key','c'],['wait',300],['snap','Cをもう一回'],['key','g'],['wait',300],['snap','G（読むだけ）']]}},
 'extension-authoring-async':{'practice-1':{...extension,expect:{},says:['','モコさん'],caption:'1秒待つブロック：押した直後は何も出ず、約1秒後に「モコさん」',alt:'「1秒後にモコにあいさつ」ブロックが赤い枠で囲まれている。実行した直後の星は何も言わず、約1秒後に「モコさん」と言う。',show:[],stage:true,
  edit:(t,p)=>say(t,p,t.make('puramokolesson_greetLater',{SECONDS:[1,[4,'1']],NAME:[1,[10,'モコ']]})),do:[['key','g'],['wait',300],['snap','実行した直後'],['wait',1200],['snap','1秒を過ぎた後']]},
  'practice-2':{...extension,expect:{},says:['','モコさん'],caption:'5秒と入れても、待つのは2秒まで',alt:'「5秒後にモコにあいさつ」ブロックが赤い枠で囲まれている。約1.5秒後はまだ何も言わず、2秒を過ぎると「モコさん」と言う。',show:[],stage:true,
  edit:(t,p)=>say(t,p,t.make('puramokolesson_greetLater',{SECONDS:[1,[4,'5']],NAME:[1,[10,'モコ']]})),do:[['key','g'],['wait',1300],['snap','約1.5秒後'],['wait',1300],['snap','2秒を過ぎた後']]}},
};
