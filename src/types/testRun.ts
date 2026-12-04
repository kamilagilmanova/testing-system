export type QuestionType = "single" | "multiple" | "text";

export type QuestionOption = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  points: number;
  options?: QuestionOption[];
};

export type TestRun = {
  id: number;
  title: string;
  description: string;
  questions: Question[];
};

