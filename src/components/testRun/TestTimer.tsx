import styled from "@emotion/styled";
import type { TestTimerProps } from "../../types/testRun";

const Aside = styled.aside`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 140px;
  padding: 12px 18px;
  border: 1px solid #e6e8eb;
  border-radius: 8px;
  background-color: white;
  color: #1672f7;
  text-align: center;
`;

const Label = styled.span`
  font-size: 15px;
  line-height: 1.3;
  color: #5a6577;
`;
const Value = styled.span`
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
`;

export function TestTimer({ time }: TestTimerProps) {
  return (
    <Aside aria-label="Оставшееся время">
      <Label>Осталось времени:</Label>
      <Value>{time}</Value>
    </Aside>
  );
}
