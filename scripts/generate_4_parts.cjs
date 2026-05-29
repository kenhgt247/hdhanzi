const fs = require('fs');

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const templates = {
  a1: {
    vocab: [
      { q: "你好，我___大明。", o: ["叫", "說", "是", "看"], key: "A", vn: "叫 (jiào): gọi, tên là." },
      { q: "請問這本___多少錢？", o: ["書", "筆", "車", "衣服"], key: "A", vn: "書 (shū): sách." },
      { q: "我今天不___，想在家休息。", o: ["舒服", "高興", "漂亮", "便宜"], key: "A", vn: "舒服 (shūfú): thoải mái." },
      { q: "他是我的___，我們一起上課。", o: ["同學", "老師", "醫生", "老闆"], key: "A", vn: "同學 (tóngxué): bạn học." }
    ],
    grammar: [
      { q: "我___一個哥哥和兩個弟弟。", o: ["有", "是", "在", "的"], key: "A", gn: "有: có." },
      { q: "昨天天氣___冷。", o: ["很", "都", "也", "不"], key: "A", gn: "很 + Adj: rất..." },
      { q: "我們明天___去學校吧。", o: ["一起", "都", "有", "是"], key: "A", gn: "一起 + V: cùng nhau làm gì." }
    ],
    listening: [
      { q: "男的想買什麼？", as: "M: 老闆，這杯咖啡多少錢？\nF: 五十元。", o: ["咖啡", "茶", "水", "果汁"], key: "A" },
      { q: "他們在哪裡？", as: "M: 請問圖書館怎麼走？\nF: 往前走就到了。", o: ["學校", "醫院", "餐廳", "銀行"], key: "A" }
    ],
    reading: [
      { q: "根據這句話，他明天要做什麼？", p: "明天是星期天，我要去圖書館看書。", o: ["去圖書館", "去買東西", "去上課", "去運動"], key: "A" }
    ]
  },
  a2: {
    vocab: [
      { q: "下雨了，我忘了帶___。", o: ["傘", "筆", "錢", "電腦"], key: "A", vn: "傘 (sǎn): cái ô." },
      { q: "如果你生病了，應該去___看醫生。", o: ["醫院", "學校", "餐廳", "公園"], key: "A", vn: "醫院 (yīyuàn): bệnh viện." }
    ],
    grammar: [
      { q: "這本書___那本書便宜。", o: ["比", "有", "在", "把"], key: "A", gn: "A 比 B + Adj." },
      { q: "我已經把功課做___了。", o: ["完", "到", "在", "給"], key: "A", gn: "把 + O + V + 完." }
    ],
    listening: [
      { q: "男的打算怎麼去台北？", as: "F: 週末你要去台北嗎？搭火車去嗎？\nM: 為了比較快，我打算搭高鐵。", o: ["搭高鐵", "搭火車", "搭巴士", "自己開車"], key: "A" }
    ],
    reading: [
      { q: "為什麼小華今天沒來上課？", p: "小華昨天晚上發燒了，今天早上請假去醫院看病。", o: ["他生病了", "他去旅行了", "他忘記了", "他起晚了"], key: "A" }
    ]
  },
  b3: {
    vocab: [
      { q: "要辦理居留證，必須先___這張表格。", o: ["填寫", "發現", "準備", "參加"], key: "A", vn: "填寫 (tiánxiě): điền vào." }
    ],
    grammar: [
      { q: "___明天下雨，我們___不去了。", o: ["如果...就", "雖然...但是", "不但...而且", "因為...所以"], key: "A", gn: "如果...就: Nếu... thì..." }
    ],
    listening: [
      { q: "女的要求男的做什麼？", as: "M: 請問可以幫我影印這份資料嗎？\nF: 對不起，影印機壞了，請你去樓下印。", o: ["去樓下影印", "幫忙修理影印機", "去買影印機", "不要印資料"], key: "A" }
    ],
    reading: [
      { q: "這篇公告主要的意思是什麼？", p: "為配合校慶活動，圖書館本週五將提早於下午五點閉館。", o: ["星期五圖書館會提早關門", "星期五圖書館不開門", "星期五圖書館有活動", "星期五圖書館開到很晚"], key: "A" }
    ]
  }
};

function generatePart(partNum, band, level, total, dist) {
    const questions = [];
    const skills = ['vocabulary', 'grammar', 'listening', 'reading'];
    const p = partNum;
    
    let templateLevel = 'a1';
    if(band === 'A' && level === 1) templateLevel = 'a1';
    if(band === 'A' && level === 2) templateLevel = 'a2';
    if(band === 'B' && level === 3) templateLevel = 'b3';
    if(band === 'B' && level === 4) templateLevel = 'b3';

    let idCounter = 1;

    for (const skill of skills) {
        const count = dist[skill];
        for(let i = 0; i < count; i++) {
            let tplList = templates[templateLevel][skill === 'vocabulary' ? 'vocab' : skill];
            if(!tplList || tplList.length === 0) tplList = templates['a1']['vocab']; // fallback
            
            const tpl = getRandomItem(tplList);
            
            // Generate id like tocfl-p1-a1-vocab-0001
            const skillCode = skill === 'vocabulary' ? 'vocab' : skill;
            const lid = band.toLowerCase() + level;
            const strId = `tocfl-p${p}-${lid}-${skillCode}-${idCounter.toString().padStart(4, '0')}`;

            // shuffle options
            let opts = [...tpl.o];
            const correctText = opts[0]; // assuming index 0 is always correct in templates
            
            opts.sort(() => Math.random() - 0.5);
            let corKey = 'A';
            const fOpts = opts.map((t, idx) => {
                const k = ['A','B','C','D'][idx];
                if (t === correctText) corKey = k;
                return { key: k, text: t };
            });

            const ty = skill === 'vocabulary' ? 'single_choice' : (skill === 'grammar' ? 'fill_blank' : (skill === 'listening' ? 'dialogue' : 'reading_comprehension'));

            const q = {
                id: strId,
                band: band,
                level: level,
                skill: skill,
                questionType: ty,
                difficulty: Math.random() > 0.8 ? 'hard' : (Math.random() > 0.4 ? 'medium' : 'easy'),
                topic: 'Trường học',
                questionText: tpl.q,
                options: fOpts,
                correctAnswer: corKey,
                explanationVi: (tpl.vn ? tpl.vn : '') + (tpl.gn ? tpl.gn : ''),
                vocabularyNote: tpl.vn || '',
                grammarNote: tpl.gn || '',
                tags: [band, `level${level}`, skill, `part${p}`],
                isActive: true,
                createdAt: "2026-05-29T00:00:00.000Z",
                updatedAt: "2026-05-29T00:00:00.000Z"
            };

            if (tpl.as) q.audioScript = tpl.as;
            if (tpl.p) q.passage = tpl.p;

            questions.push(q);
            idCounter++;
        }
    }

    const content = `import { TocflQuestion } from "../types/tocfl-dynamic";

export const tocflQuestionBankPart${p}: TocflQuestion[] = ${JSON.stringify(questions, null, 2)};
`;

    fs.writeFileSync(`src/data/tocflQuestionBankPart${p}.ts`, content, 'utf8');
    console.log(`Generated src/data/tocflQuestionBankPart${p}.ts with ${questions.length} questions`);
}

generatePart(1, 'A', 1, 300, { vocabulary: 75, grammar: 75, listening: 75, reading: 75 });
generatePart(2, 'A', 1, 300, { vocabulary: 75, grammar: 75, listening: 75, reading: 75 });
generatePart(3, 'A', 2, 300, { vocabulary: 75, grammar: 75, listening: 75, reading: 75 });
generatePart(4, 'B', 3, 300, { vocabulary: 75, grammar: 75, listening: 75, reading: 75 });
