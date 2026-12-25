// 右緊張性気胸
addCase({
  id: 'e',
  who: '72歳 男性',
  chief: '突然の右胸痛と強い呼吸困難',
  triage: '咳き込んだ直後に突然発症。会話ができず、みるみる顔色が悪くなっている。',
  type: 'obs',
  diagnosis: '右緊張性気胸',

  // [心拍数, 収縮期, 拡張期, 呼吸数, SpO2]。来院時は good と bad の中間になる
  vitals: { good: [88,118,70,18,95], bad: [154,40,24,46,66] },
  worsen: 7,

  findings: {
    hx: '家族によるとCOPDで通院中。',
    skin: '四肢は冷たく、口唇にチアノーゼ。',
    neck: '頸静脈が怒張。気管が左に偏位している。',
    lung: '右の呼吸音が消失。右は打診で鼓音。',
    abd: '異常なし。',
    echo: '右のlung slidingが消失。IVCは拡張。心嚢液なし。',
    ecg: '洞性頻脈。低電位。',
    abg: '乳酸 5.2 mmol/L、PaO₂ 48。',
    lab: '結果はまだ届かない。',
    cxr: '右肺の完全虚脱、縦隔は左へ偏位。',
    ct: '右緊張性気胸。移動中に血圧がさらに低下した。',
  },

  // 行動: [重症度の変化, 悪化速度の変化]。マイナスが改善
  effects: {
    o2: [-1,0],
    needle: [-30,-6],
    drain: [-12,-1],
    fluid: [-2,0],
  },
  maxDoses: {fluid:2},
  overdose: {},
  mistakes: {
    cxr: ['needle','画像を待った。緊張性気胸は身体所見で判断して脱気する。',5],
  },
  justified: ['needle','drain'],
  bleeding: false,
  ctSafeAfter: '',
  replies: {},

  cure: ['needle','drain'],
  goals: [
    ['lung',90,'片側の呼吸音消失が決め手になる。'],
    ['needle',210,'X線を待たずに脱気する。'],
    ['drain',600,'穿刺は一時しのぎ。必ずドレーンにつなぐ。'],
  ],
  lesson: '「ショック、頸静脈怒張、片側の呼吸音消失」がそろえば、その場で脱気。迷ったらエコーでlung slidingを見る。陽圧換気は脱気の後にする。',
});
