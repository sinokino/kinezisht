// Words: [characters, pinyin by syllable, meaning, pinyin to show if different].
const lesson = {
  number: 12,
  title: "昨天下雪了",
  pinyin: "Zuótiān xià xuě le",
  english: "It snowed yesterday",
  plain: ["今天", "昨天"],
  inDialogue: {},
  parts: [
    {
      words: [
        ["天气", "tiān qì", "weather"],
        ["这里", "zhè lǐ", "here"],
        ["天", "tiān", "weather"],
        ["下雨", "xià yǔ", "rain", "xià yǔ"],
        ["了", "le", "used at the end of a sentence to indicate a change of situation or state"],
        ["雨", "yǔ", "rain"],
        ["有点儿", "yǒu diǎnr ", "rather; a bit"],
        ["觉得", "jué de", "feel"],
        ["冷", "lěng", "cold"]
      ],
      scene: "Wang Yixue is calling Wang Yifei to ask about the situation on her end.",
      lines: [
        ["王一雪", "今天天气怎么样？", "Jīntiān tiānqì zěnmeyàng?", "How's the weather today?"],
        ["王一飞", "这里的天不太好，下雨了。", "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.", "It's not great here. It's raining."],
        ["王一雪", "雨大吗？", "Yǔ dà ma?", "Is it raining heavily?"],
        ["王一飞", "有点儿大，我觉得很冷。", "Yǒudiǎnr dà, wǒ juéde hěn lěng.", "A bit, and I feel really cold."]
      ]
    },
    {
      words: [
        ["下", "xià", "(of rain, snow, etc.) come down; fall"],
        ["雪", "xuě", "snow"],
        ["来", "lái", "come"],
        ["公司", "gōng sī", "company"],
        ["生病", "shēng bìng", "fall ill"],
        ["看病", "kàn bìng", "(of a patient) see a doctor"]
      ],
      scene: "In the company elevator, Wang Yixue and Yang Tongle are chatting.",
      lines: [
        ["王一雪", "昨天下雪了。", "Zuótiān xià xuě le.", "It snowed yesterday."],
        ["杨同乐", "是的，太冷了。", "Shì de, tài lěng le.", "Yes, it was so cold."],
        ["王一雪", "你昨天没来公司，生病了？", "Nǐ zuótiān méi lái gōngsī, shēngbìng le?", "You didn't come to the company yesterday. Were you feeling unwell?"],
        ["杨同乐", "对，我昨天去医院看病了。", "Duì, wǒ zuótiān qù yīyuàn kànbìng le.", "Yes, I went to the hospital to see a doctor."]
      ]
    },
    {
      words: [
        ["病", "bìng", "fall ill; be sick"],
        ["一点儿", "yì diǎnr ", "some; a little"],
        ["药", "yào", "medicine"],
        ["天", "tiān", "day"],
        ["回", "huí", "return; go back"],
        ["再", "zài", "then; only then"],
        ["喝", "hē", "drink"],
        ["热", "rè", "hot; warm"],
        ["水", "shuǐ", "water"]
      ],
      scene: "Yesterday at the hospital, the doctor is examining Yang Tongle.",
      lines: [
        ["杨同乐", "医生，我病了。", "Yīshēng, wǒ bìng le.", "Doctor, I'm not feeling well."],
        ["胡医生", "我看看。你觉得怎么样？", "Wǒ kànkan. Nǐ juéde zěnmeyàng?", "Let me take a look. How are you feeling?"],
        ["杨同乐", "我很冷。", "Wǒ hěn lěng.", "I feel very cold."],
        ["胡医生", "好的，吃一点儿药，今天休息半天吧。", "Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.", "Alright. Take some medicine and rest for half a day today."],
        ["杨同乐", "好的。", "Hǎo de.", "OK."],
        ["胡医生", "回家后再喝些热水。", "Huí jiā hòu zài hē xiē rè shuǐ.", "Make sure to drink some warm water after you get home."]
      ]
    }
  ]
};
