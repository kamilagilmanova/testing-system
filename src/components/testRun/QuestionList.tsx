import styled from "@emotion/styled";
import { QuestionCard } from "./QuestionCard";
import type { Question } from "../../types/testRun";

type QuestionListProps = {
  questions: Question[];
};

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

export function QuestionList({ questions }: QuestionListProps) {
  return (
    <List>
      {questions.map((question, index) => (
        <QuestionCard
          key={question.id}
          question={question}
          number={index + 1}
        />
      ))}
    </List>
  );
}
