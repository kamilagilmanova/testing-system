import type { ChoiceAnswerProps } from "../../types/testRun";
import styled from "@emotion/styled";
import { AnswerOption } from "./AnswerOption";

const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export function ChoiceAnswer({ questionId, type, options }: ChoiceAnswerProps) {
  return (
    <Options>
      {options.map((option) => (
        <AnswerOption
          key={option.id}
          type={type === "single" ? "radio" : "checkbox"}
          name={questionId}
          value={option.id}
          text={option.text}
        />
      ))}
    </Options>
  );
}
