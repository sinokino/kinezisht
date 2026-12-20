// Words: [characters, pinyin by syllable, meaning, pinyin to show if different].
const lesson = {
  number: 1,
  title: "AI小语，你好！",
  pinyin: "AI Xiǎoyǔ, nǐ hǎo!",
  english: "Hello, AI Xiaoyu!",
  plain: [],
  inDialogue: {},
  parts: [
    {
      words: [
        ["你好", "nǐ hǎo", "hello", "nǐ hǎo"],
        ["王老师", "wáng lǎo shī", "Ms. Wang (proper noun)", "Wáng lǎoshī"]
      ],
      scene: "On the first day of school, Wang Yifei is greeting the AI assistant Xiaoyu in the office.",
      lines: [
        ["王一飞", "AI小语，你好！", "AI Xiǎoyǔ, nǐ hǎo!", "Hello, AI Xiaoyu!"],
        ["小语", "王老师，你好！", "Wáng lǎoshī, nǐ hǎo!", "Hello, Ms. Wang!"]
      ]
    },
    {
      words: [
        ["大家", "dà jiā", "everybody"],
        ["好", "hǎo", "good; fine"],
        ["学生", "xué shēng", "student"],
        ["们", "men", "used after a personal pronoun or a noun to show plural number"],
        ["老师", "lǎo shī", "teacher"],
        ["您", "nín", "you (polite)"],
        ["你们", "nǐ men", "you (plural)"]
      ],
      scene: "On the first day of school, the students are learning greetings in class.",
      lines: [
        ["王一飞", "大家好！", "Dàjiā hǎo!", "Hello, everyone!"],
        ["学生们", "老师，您好！", "Lǎoshī, nín hǎo!", "Hello, teacher!"],
        ["小语", "你们好！", "Nǐmen hǎo!", "Hello, all!"],
        ["学生们", "你好，小语！", "Nǐ hǎo, Xiǎoyǔ!", "Hello, Xiaoyu!"]
      ]
    },
    {
      words: [
        ["谢谢", "xiè xie", "thank you"],
        ["不客气", "bú kè qi", "you're welcome", "bú kèqi"],
        ["同学", "tóng xué", "classmate"],
        ["再见", "zài jiàn", "goodbye"]
      ],
      scene: "On the first day of school, the students are learning how to say thank you and goodbye in class.",
      lines: [
        ["学生们", "谢谢！", "Xièxie!", "Thank you!"],
        ["小语", "不客气！", "Bú kèqi!", "You're welcome!"],
        ["王一飞", "同学们，再见！", "Tóngxuémen, zàijiàn!", "Goodbye, class!"],
        ["学生们", "老师，再见！", "Lǎoshī, zàijiàn!", "Goodbye, teacher!"]
      ]
    }
  ]
};
