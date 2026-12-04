import styled from "@emotion/styled";
import { QuestionList } from "./QuestionList";
import type { Question } from "../../types/testRun";

type TestFormProps = {
  questions: Question[];
};

const Form = styled.div`
  max-width: 930px;
`;

export function TestForm({ questions }: TestFormProps) {
  return (
    <Form>
      <QuestionList questions={questions} />
    </Form>
  );
}
