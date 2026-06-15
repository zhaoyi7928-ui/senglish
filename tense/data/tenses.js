/* ============================================================
   小壮学时态 —— 16 种时态数据（4 时 × 4 体）
   group: 现在 / 过去 / 将来 / 过去将来
   每条: id, group, cn, en, formula(网格短公式), forms{aff,neg,que},
         uses[], signals[], ex[{en,cn,hl}]（hl=句中要高亮的谓语）
   ============================================================ */
window.TENSES = [
  /* ---------- 现在 ---------- */
  { id:"present-simple", group:"现在", cn:"一般现在时", en:"Simple Present",
    formula:"do / does（V / V-s）",
    forms:{ aff:"主语 + 动词原形（第三人称单数 +s/es）", neg:"主语 + don't / doesn't + 动词原形", que:"Do / Does + 主语 + 动词原形 ?" },
    uses:["经常、习惯性的动作","客观事实、普遍真理","时刻表、安排好的将来"],
    signals:["always","usually","often","sometimes","every day","on Mondays"],
    ex:[
      {en:"She works in a bank.", cn:"她在银行工作。", hl:"works"},
      {en:"The sun rises in the east.", cn:"太阳从东方升起。", hl:"rises"},
      {en:"I usually get up at six.", cn:"我通常六点起床。", hl:"get up"}
    ]},
  { id:"present-continuous", group:"现在", cn:"现在进行时", en:"Present Continuous",
    formula:"am / is / are + V-ing",
    forms:{ aff:"主语 + am/is/are + 现在分词", neg:"主语 + am/is/are + not + 现在分词", que:"Am/Is/Are + 主语 + 现在分词 ?" },
    uses:["此刻正在进行的动作","现阶段持续进行的动作","按计划即将发生（go/come 等）"],
    signals:["now","right now","at the moment","Look!","Listen!"],
    ex:[
      {en:"She is writing a letter now.", cn:"她现在正在写信。", hl:"is writing"},
      {en:"Look! The bus is coming.", cn:"看！公交车来了。", hl:"is coming"},
      {en:"They are playing football.", cn:"他们正在踢足球。", hl:"are playing"}
    ]},
  { id:"present-perfect", group:"现在", cn:"现在完成时", en:"Present Perfect",
    formula:"have / has + 过去分词",
    forms:{ aff:"主语 + have/has + 过去分词", neg:"主语 + have/has + not + 过去分词", que:"Have/Has + 主语 + 过去分词 ?" },
    uses:["过去的动作对现在造成影响或结果","持续到现在的状态（for / since）","刚刚完成的动作"],
    signals:["already","yet","just","ever","never","before","for","since"],
    ex:[
      {en:"I have finished my homework.", cn:"我已经完成作业了。", hl:"have finished"},
      {en:"She has lived here for ten years.", cn:"她在这儿住了十年了。", hl:"has lived"},
      {en:"Have you ever been to Beijing?", cn:"你去过北京吗？", hl:"Have"}
    ]},
  { id:"present-perfect-continuous", group:"现在", cn:"现在完成进行时", en:"Present Perfect Continuous",
    formula:"have / has been + V-ing",
    forms:{ aff:"主语 + have/has been + 现在分词", neg:"主语 + have/has not been + 现在分词", que:"Have/Has + 主语 + been + 现在分词 ?" },
    uses:["从过去持续到现在、可能还要继续的动作","强调动作已持续的时间"],
    signals:["for","since","all day","all morning","how long"],
    ex:[
      {en:"I have been studying English for three hours.", cn:"我已经学英语三个小时了。", hl:"have been studying"},
      {en:"It has been raining since morning.", cn:"从早上就一直在下雨。", hl:"has been raining"}
    ]},

  /* ---------- 过去 ---------- */
  { id:"past-simple", group:"过去", cn:"一般过去时", en:"Simple Past",
    formula:"动词过去式（V-ed）",
    forms:{ aff:"主语 + 动词过去式", neg:"主语 + didn't + 动词原形", que:"Did + 主语 + 动词原形 ?" },
    uses:["过去某时发生并已结束的动作","过去的习惯"],
    signals:["yesterday","last week","... ago","in 2010","just now"],
    ex:[
      {en:"I visited my grandma yesterday.", cn:"我昨天看望了奶奶。", hl:"visited"},
      {en:"He went to school by bus.", cn:"他坐公交车去上学。", hl:"went"},
      {en:"They didn't watch TV last night.", cn:"他们昨晚没看电视。", hl:"didn't watch"}
    ]},
  { id:"past-continuous", group:"过去", cn:"过去进行时", en:"Past Continuous",
    formula:"was / were + V-ing",
    forms:{ aff:"主语 + was/were + 现在分词", neg:"主语 + was/were + not + 现在分词", que:"Was/Were + 主语 + 现在分词 ?" },
    uses:["过去某一时刻正在进行的动作","过去某动作发生时，另一动作正在进行（when / while）"],
    signals:["at that time","at 8 last night","when","while"],
    ex:[
      {en:"I was reading when he came in.", cn:"他进来时我正在读书。", hl:"was reading"},
      {en:"They were having dinner at seven.", cn:"他们七点正在吃晚饭。", hl:"were having"}
    ]},
  { id:"past-perfect", group:"过去", cn:"过去完成时", en:"Past Perfect",
    formula:"had + 过去分词",
    forms:{ aff:"主语 + had + 过去分词", neg:"主语 + had not + 过去分词", que:"Had + 主语 + 过去分词 ?" },
    uses:["“过去的过去”——某过去时间之前已完成的动作","常与一般过去时对比（先发生的用过去完成）"],
    signals:["by","before","by the time","after","already（过去语境）"],
    ex:[
      {en:"When I arrived, the train had left.", cn:"我到达时火车已经开走了。", hl:"had left"},
      {en:"She had finished her work before lunch.", cn:"午饭前她已完成工作。", hl:"had finished"}
    ]},
  { id:"past-perfect-continuous", group:"过去", cn:"过去完成进行时", en:"Past Perfect Continuous",
    formula:"had been + V-ing",
    forms:{ aff:"主语 + had been + 现在分词", neg:"主语 + had not been + 现在分词", que:"Had + 主语 + been + 现在分词 ?" },
    uses:["过去某时之前一直在持续进行的动作"],
    signals:["for","since","before","by the time"],
    ex:[
      {en:"He had been waiting for an hour before she came.", cn:"她来之前他已经等了一个小时。", hl:"had been waiting"}
    ]},

  /* ---------- 将来 ---------- */
  { id:"future-simple", group:"将来", cn:"一般将来时", en:"Simple Future",
    formula:"will + V / be going to + V",
    forms:{ aff:"主语 + will + 动词原形（或 be going to + 动词原形）", neg:"主语 + won't + 动词原形", que:"Will + 主语 + 动词原形 ?" },
    uses:["将来要发生的动作或状态","临时做出的决定（will）","计划、打算（be going to）"],
    signals:["tomorrow","next week","soon","in the future","the day after tomorrow"],
    ex:[
      {en:"I will call you tomorrow.", cn:"我明天给你打电话。", hl:"will call"},
      {en:"It is going to rain.", cn:"要下雨了。", hl:"is going to rain"},
      {en:"They will arrive soon.", cn:"他们很快就到。", hl:"will arrive"}
    ]},
  { id:"future-continuous", group:"将来", cn:"将来进行时", en:"Future Continuous",
    formula:"will be + V-ing",
    forms:{ aff:"主语 + will be + 现在分词", neg:"主语 + won't be + 现在分词", que:"Will + 主语 + be + 现在分词 ?" },
    uses:["将来某一时刻正在进行的动作"],
    signals:["this time tomorrow","at 8 tomorrow","at this moment tomorrow"],
    ex:[
      {en:"This time tomorrow I will be flying to London.", cn:"明天此时我将在飞往伦敦的途中。", hl:"will be flying"}
    ]},
  { id:"future-perfect", group:"将来", cn:"将来完成时", en:"Future Perfect",
    formula:"will have + 过去分词",
    forms:{ aff:"主语 + will have + 过去分词", neg:"主语 + won't have + 过去分词", que:"Will + 主语 + have + 过去分词 ?" },
    uses:["将来某时间之前将要完成的动作"],
    signals:["by","by the end of","by then","before + 将来时间"],
    ex:[
      {en:"By next year, I will have graduated.", cn:"到明年我将已经毕业。", hl:"will have graduated"},
      {en:"She will have finished by six.", cn:"她六点前将完成。", hl:"will have finished"}
    ]},
  { id:"future-perfect-continuous", group:"将来", cn:"将来完成进行时", en:"Future Perfect Continuous",
    formula:"will have been + V-ing",
    forms:{ aff:"主语 + will have been + 现在分词", neg:"主语 + won't have been + 现在分词", que:"Will + 主语 + have been + 现在分词 ?" },
    uses:["到将来某时为止一直持续进行的动作"],
    signals:["by ...","for ...","by the time"],
    ex:[
      {en:"By next month, I will have been working here for five years.", cn:"到下个月，我将在这里工作满五年。", hl:"will have been working"}
    ]},

  /* ---------- 过去将来（多用于间接引语/宾语从句，进阶）---------- */
  { id:"past-future-simple", group:"过去将来", cn:"一般过去将来时", en:"Future in the Past",
    formula:"would + V / was-were going to + V",
    forms:{ aff:"主语 + would + 动词原形（或 was/were going to + 动词原形）", neg:"主语 + wouldn't + 动词原形", que:"Would + 主语 + 动词原形 ?" },
    uses:["站在过去的角度叙述将来的动作（常见于宾语从句、间接引语）"],
    signals:["（多出现在 said / knew / thought 等之后）"],
    ex:[
      {en:"He said he would come.", cn:"他说他会来。", hl:"would come"},
      {en:"I knew it was going to rain.", cn:"我就知道要下雨。", hl:"was going to rain"}
    ]},
  { id:"past-future-continuous", group:"过去将来", cn:"过去将来进行时", en:"Future in the Past Continuous",
    formula:"would be + V-ing",
    forms:{ aff:"主语 + would be + 现在分词", neg:"主语 + wouldn't be + 现在分词", que:"Would + 主语 + be + 现在分词 ?" },
    uses:["从过去的角度看，将来某时正在进行的动作"],
    signals:["（间接引语中）"],
    ex:[
      {en:"She said she would be waiting for me.", cn:"她说她会一直等我。", hl:"would be waiting"}
    ]},
  { id:"past-future-perfect", group:"过去将来", cn:"过去将来完成时", en:"Future in the Past Perfect",
    formula:"would have + 过去分词",
    forms:{ aff:"主语 + would have + 过去分词", neg:"主语 + wouldn't have + 过去分词", que:"Would + 主语 + have + 过去分词 ?" },
    uses:["从过去的角度看，将来某时之前将完成的动作"],
    signals:["（间接引语中）"],
    ex:[
      {en:"He thought he would have finished by then.", cn:"他以为到那时他已完成。", hl:"would have finished"}
    ]},
  { id:"past-future-perfect-continuous", group:"过去将来", cn:"过去将来完成进行时", en:"Future in the Past Perfect Continuous",
    formula:"would have been + V-ing",
    forms:{ aff:"主语 + would have been + 现在分词", neg:"主语 + wouldn't have been + 现在分词", que:"Would + 主语 + have been + 现在分词 ?" },
    uses:["从过去的角度看，到将来某时为止一直持续的动作"],
    signals:["（间接引语中）"],
    ex:[
      {en:"She said she would have been teaching for 20 years by 2020.", cn:"她说到 2020 年她将已教书 20 年。", hl:"would have been teaching"}
    ]}
];

window.TENSE_GROUPS = ["现在","过去","将来","过去将来"];
