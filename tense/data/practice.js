/* ============================================================
   小壮学时态 —— 练习题库
   blank: 选词填空 { q, verb(原形提示), answer, options[], tense, tip }
   identify: 判断时态 { q, answer(=tense id), tip }（选项运行时由时态名生成）
   ============================================================ */
window.PRACTICE = {
  blank: [
    {q:"She ___ a letter at the moment.", verb:"write", answer:"is writing", options:["is writing","writes","wrote","will write"], tense:"present-continuous", tip:"at the moment → 现在进行时"},
    {q:"Water ___ at 100°C.", verb:"boil", answer:"boils", options:["boils","is boiling","boiled","has boiled"], tense:"present-simple", tip:"客观真理 → 一般现在时"},
    {q:"I ___ my homework already.", verb:"finish", answer:"have finished", options:["have finished","finished","finish","am finishing"], tense:"present-perfect", tip:"already → 现在完成时"},
    {q:"Look! The baby ___.", verb:"cry", answer:"is crying", options:["is crying","cries","cried","has cried"], tense:"present-continuous", tip:"Look! → 现在进行时"},
    {q:"He ___ to Shanghai last week.", verb:"go", answer:"went", options:["went","goes","has gone","will go"], tense:"past-simple", tip:"last week → 一般过去时"},
    {q:"When I arrived, the film ___.", verb:"start", answer:"had started", options:["had started","started","starts","has started"], tense:"past-perfect", tip:"先发生（过去的过去）→ 过去完成时"},
    {q:"They ___ football when it began to rain.", verb:"play", answer:"were playing", options:["were playing","played","are playing","have played"], tense:"past-continuous", tip:"when ... began → 过去进行时"},
    {q:"I ___ you tomorrow.", verb:"call", answer:"will call", options:["will call","call","called","am calling"], tense:"future-simple", tip:"tomorrow → 一般将来时"},
    {q:"By next year she ___ from college.", verb:"graduate", answer:"will have graduated", options:["will have graduated","graduates","graduated","will graduate"], tense:"future-perfect", tip:"By next year → 将来完成时"},
    {q:"We ___ English for two hours so far.", verb:"study", answer:"have been studying", options:["have been studying","studied","study","will study"], tense:"present-perfect-continuous", tip:"for two hours so far → 现在完成进行时"},
    {q:"My father ___ in a hospital. He is a doctor.", verb:"work", answer:"works", options:["works","is working","worked","has worked"], tense:"present-simple", tip:"长期事实 → 一般现在时"},
    {q:"Listen! Someone ___ at the door.", verb:"knock", answer:"is knocking", options:["is knocking","knocks","knocked","has knocked"], tense:"present-continuous", tip:"Listen! → 现在进行时"},
    {q:"She ___ her keys, so she can't get in now.", verb:"lose", answer:"has lost", options:["has lost","lost","loses","had lost"], tense:"present-perfect", tip:"对现在有影响 → 现在完成时"},
    {q:"I ___ a strange noise and went downstairs.", verb:"hear", answer:"heard", options:["heard","hear","have heard","was hearing"], tense:"past-simple", tip:"过去先后动作 → 一般过去时"},
    {q:"This time tomorrow we ___ over the ocean.", verb:"fly", answer:"will be flying", options:["will be flying","will fly","are flying","fly"], tense:"future-continuous", tip:"this time tomorrow → 将来进行时"},
    {q:"He said he ___ come to the party.", verb:"will→would", answer:"would come", options:["would come","will come","comes","came"], tense:"past-future-simple", tip:"said + 将来 → 过去将来时"},
    {q:"By the time you arrive, I ___ cooking.", verb:"finish", answer:"will have finished", options:["will have finished","finish","finished","am finishing"], tense:"future-perfect", tip:"By the time（将来）→ 将来完成时"},
    {q:"The train ___ at 9 a.m. every day.", verb:"leave", answer:"leaves", options:["leaves","is leaving","left","will leave"], tense:"present-simple", tip:"时刻表 → 一般现在时"},
    {q:"While I ___ TV, the phone rang.", verb:"watch", answer:"was watching", options:["was watching","watched","watch","have watched"], tense:"past-continuous", tip:"While ... rang → 过去进行时"},
    {q:"She ___ here since 2015.", verb:"live", answer:"has lived", options:["has lived","lived","lives","is living"], tense:"present-perfect", tip:"since 2015 → 现在完成时"},
    {q:"Don't worry, I ___ you with it.", verb:"help", answer:"will help", options:["will help","help","helped","am helping"], tense:"future-simple", tip:"临时决定 → 一般将来时（will）"},
    {q:"I ___ my homework when my mother came in.", verb:"do", answer:"was doing", options:["was doing","did","do","have done"], tense:"past-continuous", tip:"came in 时正在进行 → 过去进行时"},
    {q:"By 5 pm yesterday, she ___ the report.", verb:"finish", answer:"had finished", options:["had finished","finished","has finished","finishes"], tense:"past-perfect", tip:"过去某时之前完成 → 过去完成时"},
    {q:"By next month I ___ here for five years.", verb:"work", answer:"will have been working", options:["will have been working","work","worked","am working"], tense:"future-perfect-continuous", tip:"到将来某时持续 → 将来完成进行时"}
  ],
  identify: [
    {q:"I have finished my homework.", answer:"present-perfect", tip:"have + 过去分词"},
    {q:"She is reading a book now.", answer:"present-continuous", tip:"is + V-ing + now"},
    {q:"They went to Paris last summer.", answer:"past-simple", tip:"动词过去式 + last summer"},
    {q:"Water boils at 100 degrees.", answer:"present-simple", tip:"客观真理"},
    {q:"I was sleeping when you called.", answer:"past-continuous", tip:"was + V-ing"},
    {q:"He will arrive tomorrow.", answer:"future-simple", tip:"will + 动词原形"},
    {q:"When I got there, the bus had already left.", answer:"past-perfect", tip:"had + 过去分词"},
    {q:"By next month I will have finished the course.", answer:"future-perfect", tip:"will have + 过去分词"},
    {q:"It has been raining since morning.", answer:"present-perfect-continuous", tip:"has been + V-ing"},
    {q:"This time tomorrow I'll be flying to Tokyo.", answer:"future-continuous", tip:"will be + V-ing"},
    {q:"She said she would help me.", answer:"past-future-simple", tip:"would + 动词原形"},
    {q:"We have lived here for ten years.", answer:"present-perfect", tip:"have + 过去分词 + for"},
    {q:"The kids are playing outside.", answer:"present-continuous", tip:"are + V-ing"},
    {q:"He had been studying for hours before the exam.", answer:"past-perfect-continuous", tip:"had been + V-ing"},
    {q:"I usually drink coffee in the morning.", answer:"present-simple", tip:"usually + 动词原形"},
    {q:"They were watching TV at 9 last night.", answer:"past-continuous", tip:"were + V-ing"}
  ]
};
