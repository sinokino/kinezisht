// Words: [characters, pinyin by syllable, meaning, pinyin to show if different].
const lesson = {
  number: 10,
  title: "这儿的苹果真便宜！",
  pinyin: "Zhèr de píngguǒ zhēn piányi!",
  english: "The apples here are really affordable!",
  plain: ["多少"],
  inDialogue: {},
  parts: [
    {
      words: [
        ["杯子", "bēi zi", "cup; glass"],
        ["售货员", "shòu huò yuán", "shop assistant; salesperson; vendor"],
        ["这边", "zhè biān", "here; this side"],
        ["钱", "qián", "money"],
        ["这些", "zhè xiē", "these"],
        ["块", "kuài", "yuan (spoken); measure word for money"],
        ["那些", "nà xiē", "those"]
      ],
      scene: "In a small shop, Wang Yixue is buying a cup.",
      lines: [
        ["王一雪", "请问，有杯子吗？", "Qǐngwèn, yǒu bēizi ma?", "Excuse me, do you have any cups?"],
        ["售货员", "有，杯子在这边。", "Yǒu, bēizi zài zhèbiān.", "Yes, the cups are over here."],
        ["王一雪", "多少钱一个？", "Duōshao qián yí gè?", "How much is one?"],
        ["售货员", "这些五块钱一个，那些十块钱一个。", "Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè.", "These are five yuan each, and those are ten yuan each."],
        ["王一雪", "我买这个吧。", "Wǒ mǎi zhège ba.", "I'll take this one, please."]
      ]
    },
    {
      words: [
        ["这儿", "zhèr ", "here"],
        ["水果", "shuǐ guǒ", "fruit"],
        ["少", "shǎo", "few; little"],
        ["斤", "jīn", "jin (half a kilogram)"],
        ["苹果", "píng guǒ", "apple"],
        ["便宜", "pián yi", "cheap; affordable"]
      ],
      scene: "At the market, Wang Yixue is buying fruit.",
      lines: [
        ["王一雪", "这儿的水果真不少！", "Zhèr de shuǐguǒ zhēn bù shǎo!", "There's so much fruit here!"],
        ["售货员", "您想买什么？", "Nín xiǎng mǎi shénme?", "What would you like to buy?"],
        ["王一雪", "我想买两斤苹果。", "Wǒ xiǎng mǎi liǎng jīn píngguǒ.", "I'd like two jin of apples, please."],
        ["售货员", "苹果三块五一斤。这些七块二，七块钱吧。", "Píngguǒ sān kuài wǔ yì jīn. Zhèxiē qī kuài èr, qī kuài qián ba.", "The apples are 3.5 yuan per jin. That's 7.2 yuan in total, so let's round it down to 7 yuan."],
        ["王一雪", "好的，这儿的苹果真便宜！", "Hǎo de, zhèr de píngguǒ zhēn piányi!", "Great! The apples here are really affordable!"]
      ]
    },
    {
      words: [
        ["商店", "shāng diàn", "shop; store"],
        ["衣服", "yī fu", "clothes"],
        ["件", "jiàn", "measure word for clothes; piece"],
        ["元", "yuán", "yuan"],
        ["怎么样", "zěn me yàng", "how (asking about quality, condition, opinion, etc.)"],
        ["贵", "guì", "expensive"],
        ["穿", "chuān", "wear; put on"],
        ["女", "nǚ", "female; woman"],
        ["男", "nán", "male; man"],
        ["那儿", "nàr ", "there; that place"]
      ],
      scene: "In the shopping mall, Liu Ming and Wang Yixue are shopping for clothes for their children.",
      lines: [
        ["王一雪", "这家商店衣服真多！这件一百元，怎么样？", "Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yìbǎi yuán, zěnmeyàng?", "There are so many clothes in this store! This one is 100 yuan. What do you think?"],
        ["刘明", "好看，也不贵。", "Hǎokàn, yě bú guì.", "It looks great, and it's not expensive."],
        ["王一雪", "小雪能穿，买一件吧。", "Xiǎoxuě néng chuān, mǎi yí jiàn ba.", "Xiaoxue can wear it. Let's get one."],
        ["刘明", "好的。小明能穿吗？", "Hǎo de. Xiǎomíng néng chuān ma?", "Okay. Do you think Xiaoming can wear it too?"],
        ["王一雪", "不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。", "Bù néng. Zhèxiē shì nǚ háizi chuān de yīfu, nán háizi de yīfu zài nàr.", "No. These are girls' clothes. The boys' section is over there."],
        ["刘明", "好的。", "Hǎo de.", "Alright."]
      ]
    }
  ]
};
