import { Type } from "./types";

export const INITIAL_QUESTIONS: Type.Question[] = [
  {
    id: "1",
    sentence: "______ tired, she still finished the report on time.",
    options: ["Although", "Because", "Unless", "If"],
    correctAnswer: "Although",
    difficulty: "Junior",
    category: "状语从句",
    explanation: {
      rule: "Although 引导让步状语从句，表示“尽管”。",
      example: "Although it was raining, they went out.",
      commonMistake: "不要在 although 引导的句子中同时使用 but。",
      analysis: "句子前后逻辑为转折关系：尽管累，但还是完成了。因此选 Although。"
    }
  },
  {
    id: "2",
    sentence: "The boy ______ is wearing a red cap is my brother.",
    options: ["who", "which", "whom", "whose"],
    correctAnswer: "who",
    difficulty: "Junior",
    category: "定语从句",
    explanation: {
      rule: "who 引导定语从句，修饰人，在从句中作主语。",
      example: "The girl who is singing is my sister.",
      commonMistake: "which 修饰物，不能修饰人。",
      analysis: "先行词是 The boy，从句缺主语，故选 who。"
    }
  },
  {
    id: "3",
    sentence: "______ his homework, he went out to play football.",
    options: ["Finished", "Finishing", "To finish", "Having finished"],
    correctAnswer: "Having finished",
    difficulty: "Senior",
    category: "非谓语动词",
    explanation: {
      rule: "Having done 表示动作发生在主句动作之前。",
      example: "Having seen the movie, I don't want to see it again.",
      commonMistake: "注意逻辑主语的一致性。",
      analysis: "“做完作业”发生在“出去踢球”之前，且逻辑主语是 he，表示主动完成，故用完成分词形式。"
    }
  },
  {
    id: "4",
    sentence: "I don't know ______ he will come or not.",
    options: ["if", "whether", "that", "what"],
    correctAnswer: "whether",
    difficulty: "Middle",
    category: "宾语从句",
    explanation: {
      rule: "whether ... or not 是固定搭配，表示“是否”。",
      example: "I wonder whether it will rain or not.",
      commonMistake: "if 通常不与 or not 直接连用。",
      analysis: "句末有 or not，引导宾语从句时首选 whether。"
    }
  },
  {
    id: "5",
    sentence: "The news ______ our team won the game excited everyone.",
    options: ["which", "that", "what", "how"],
    correctAnswer: "that",
    difficulty: "Senior",
    category: "同位语从句",
    explanation: {
      rule: "that 引导同位语从句，解释说明名词的内容，在从句中不作成分。",
      example: "The fact that he failed is surprising.",
      commonMistake: "容易与定语从句混淆，定语从句中 that 作成分。",
      analysis: "“我们的队伍赢了比赛”是 news 的具体内容，that 在从句中不作成分，故为同位语从句。"
    }
  },
  {
    id: "6",
    sentence: "It is important ______ us to learn English well.",
    options: ["for", "of", "to", "with"],
    correctAnswer: "for",
    difficulty: "Junior",
    category: "固定句型",
    explanation: {
      rule: "It is + adj. + for sb. to do sth. 表示对某人来说做某事是怎么样的。",
      example: "It is easy for him to swim.",
      commonMistake: "注意 of 用于形容词描述人的品质（如 kind, brave）。",
      analysis: "important 是描述事情的特征，而非人的品质，故用 for。"
    }
  },
  {
    id: "7",
    sentence: "He spoke so fast ______ I couldn't follow him.",
    options: ["that", "as", "than", "which"],
    correctAnswer: "that",
    difficulty: "Middle",
    category: "状语从句",
    explanation: {
      rule: "so...that... 引导结果状语从句，表示“如此...以至于...”。",
      example: "He was so tired that he fell asleep immediately.",
      commonMistake: "不要遗漏 that。",
      analysis: "句子结构为 so + adj./adv. + that，表示说话太快导致的结果。"
    }
  },
  {
    id: "8",
    sentence: "The book ______ I bought yesterday is very interesting.",
    options: ["who", "whose", "which", "whom"],
    correctAnswer: "which",
    difficulty: "Junior",
    category: "定语从句",
    explanation: {
      rule: "which 引导定语从句，修饰物，在从句中作宾语。",
      example: "The car which he drives is new.",
      commonMistake: "修饰物时不能用 who。",
      analysis: "先行词是 The book，从句中 bought 缺宾语，故选 which。"
    }
  },
  {
    id: "9",
    sentence: "______ the weather, the sports meeting will be held on time.",
    options: ["Whatever", "However", "No matter", "Whether"],
    correctAnswer: "Whatever",
    difficulty: "Senior",
    category: "状语从句",
    explanation: {
      rule: "Whatever 引导让步状语从句，相当于 no matter what，后接名词或从句。",
      example: "Whatever happens, stay calm.",
      commonMistake: "However 后接形容词或副词。",
      analysis: "后接名词 the weather，表示“无论天气如何”，故选 Whatever。"
    }
  },
  {
    id: "10",
    sentence: "I remember ______ him somewhere before.",
    options: ["to see", "seeing", "saw", "seen"],
    correctAnswer: "seeing",
    difficulty: "Middle",
    category: "非谓语动词",
    explanation: {
      rule: "remember doing sth. 表示记得做过某事；remember to do sth. 表示记得要做某事。",
      example: "I remember closing the door.",
      commonMistake: "注意动作是否已经发生。",
      analysis: "根据 before 可知动作已发生，表示记得见过他，故用 seeing。"
    }
  }
];
