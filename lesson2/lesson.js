// Words: [characters, pinyin by syllable, meaning, pinyin to show if different].
const lesson = {
  number: 2,
  title: "我叫李文",
  pinyin: "Wǒ jiào Lǐ Wén",
  english: "My name is Li Wen",
  plain: ["你好"],
  inDialogue: { 不: "bú" },
  parts: [
    {
      words: [
        ["请问", "qǐng wèn", "excuse me; may I ask"],
        ["你", "nǐ", "you (singular)"],
        ["叫", "jiào", "be called"],
        ["什么", "shén me", "what"],
        ["名字", "míng zi", "name"],
        ["我", "wǒ", "I; me"]
      ],
      scene: "Wang Yifei is getting to know the students in the classroom.",
      lines: [
        ["王一飞", "请问，你叫什么名字？", "Qǐngwèn, nǐ jiào shénme míngzi?", "May I ask, what's your name?"],
        ["陈天中", "我叫陈天中。", "Wǒ jiào Chén Tiānzhōng.", "My name is Chen Tianzhong."]
      ]
    },
    {
      words: [
        ["不", "bù", "not; no"],
        ["是", "shì", "be"],
        ["对不起", "duì bu qǐ", "sorry"],
        ["没关系", "méi guān xi", "that's all right; never mind", "méi guānxi"],
        ["没事", "méi shì", "it doesn't matter"]
      ],
      scene: "On campus, Chen Tianzhong greets Bai Jiayue but mistakes her for someone else.",
      lines: [
        ["陈天中", "你好，安妮！", "Nǐ hǎo, Ānnī!", "Hello, Annie!"],
        ["白家月", "你好，陈天中！我不是安妮，我是白家月。", "Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.", "Hello, Chen Tianzhong! I'm not Annie. I'm Bai Jiayue."],
        ["陈天中", "对不起！", "Duìbuqǐ!", "Sorry!"],
        ["白家月", "没关系！", "Méi guānxi!", "It's okay!"]
      ]
    },
    {
      words: [
        ["很", "hěn", "very"],
        ["高兴", "gāo xìng", "glad; happy"],
        ["认识", "rèn shi", "know; become acquainted with"],
        ["也", "yě", "also; too"]
      ],
      scene: "Li Wen and Bai Jiayue are meeting for the first time on campus.",
      lines: [
        ["李文", "你好！我叫李文。", "Nǐ hǎo! Wǒ jiào Lǐ Wén.", "Hello! My name is Li Wen."],
        ["白家月", "你好！我叫白家月。", "Nǐ hǎo! Wǒ jiào Bái Jiāyuè.", "Hello! My name is Bai Jiayue."],
        ["李文", "很高兴认识你。", "Hěn gāoxìng rènshi nǐ.", "Nice to meet you."],
        ["白家月", "认识你我也很高兴。", "Rènshi nǐ wǒ yě hěn gāoxìng.", "Nice to meet you too."]
      ]
    }
  ]
};
