export namespace Type {
  export type Difficulty = "Junior" | "Middle" | "Senior";

  export interface Explanation {
    rule: string;
    example: string;
    commonMistake: string;
    analysis: string;
  }

  export interface Question {
    id: string;
    sentence: string;
    options: string[];
    correctAnswer: string;
    difficulty: Difficulty;
    category: string;
    explanation: Explanation;
  }

  export interface UserAnswer {
    questionId: string;
    selectedAnswer: string;
    isCorrect: boolean;
  }
}
