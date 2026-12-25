// 新しい症例のひな形。コピーして case-13-xxx.js のような名前にし、中身を書き換える。
// そのあと index.html の「症例を足すときは」の下に、次の1行を加える。
//   <script src="case-13-xxx.js"></script>
// 使える行動の名前（help、iv、fluid など）は README.md の表にある。
addCase({
  id: 'g',                         // 他の症例と重ならない名前。あとで変えると練習記録が切れる
  who: '58歳 女性',                // 実在の患者の情報は書かない
  chief: '主訴を一言で',
  triage: '来院時の状況を1〜2文で。診断名は書かない。',
  type: 'hypo',                    // hypo dist card obs（ショックの4型）/ resp 呼吸 / neuro 脳 / meta 代謝
  diagnosis: '診断名',

  // [心拍数, 収縮期, 拡張期, 呼吸数, SpO2]。来院時は good と bad の中間になる
  vitals: { good: [86, 118, 70, 16, 98], bad: [156, 42, 22, 40, 86] },
  worsen: 3,                       // 悪化の速さ。2 ゆっくり / 4 速い / 7 数分で心停止

  // 診察と検査の結果。書かなかった項目は「実施した」とだけ出る
  findings: {
    hx: '病歴',
    skin: '皮膚と四肢の所見',
    neck: '頸静脈と気管の所見',
    lung: '聴診の所見',
    abd: '腹部の所見',
    echo: 'エコーの所見',
    ecg: '心電図の所見',
    abg: '血液ガスの結果',
    lab: '採血の結果',
    cxr: '胸部X線の所見',
    ct: 'CTの所見',
  },

  // 行動: [重症度の変化, 悪化速度の変化]。マイナスが改善。重症度は50で始まり、100で心停止
  effects: {
    fluid: [-7, 0],
    blood: [-18, -1.8],
    sur: [-3, -1.6],
  },
  maxDoses: { fluid: 2, blood: 2 },   // 何回まで効くか。書かなければ1回
  overdose: {                         // 上の回数を超えたときの害: [重症度の増加, 説明]
    fluid: [5, '晶質液を入れすぎた。'],
  },
  mistakes: {},                       // 避けたい行動: [先に必要な行動 か null, 説明, 重症度の増加]
  justified: [],                      // 使ってよいもの: im dob hep lys needle drain bzd ins ntg nic furo niv pace
  bleeding: true,                     // 出血があれば true。抗血栓薬が害になる
  ctSafeAfter: '',                    // この行動のあとならCTに行ってよい（例 'nad'）
  ctSafe: false,                      // true なら最初からCTに行ってよい（脳卒中など）
  recheck: {},                        // 治療後に再検した結果: glu: ['dex', '再検で142 mg/dL。']
  // endText: '時間枠を過ぎた。',     // 悪化しきったときの文。書かなければ心停止
  replies: { sur: '外科が手術室を準備している。' },

  cure: ['blood', 'sur'],             // 立ち上がりに必須の行動
  goals: [                            // 振り返りの項目: [行動, 目標の秒数, 理由]
    ['blood', 420, 'なぜ必要か。'],
    ['sur', 480, 'なぜ必要か。'],
  ],
  lesson: '次に持っていくことを2文で。',
});
