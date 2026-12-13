import type { Question, TestAnswer } from "../types/testRun";

export function collectAnswers(
  form: HTMLFormElement,
  questions: Question[],
): TestAnswer[] {
  const formData = new FormData(form);

  return questions.map((question) => ({
    questionId: question.id,
    values: formData.getAll(question.id).map((value) => String(value).trim()),
  }));
}

export function countUnansweredQuestion(answers: TestAnswer[]): number {
  return answers.filter(
    (answer) =>
      answer.values.length === 0 ||
      answer.values.every((value) => value === ""),
  ).length;
}
