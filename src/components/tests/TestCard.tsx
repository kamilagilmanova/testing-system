import styled from "@emotion/styled";
import { Link } from "react-router";
import type { TestItem } from "../../types";
import { useTheme, type Theme } from "../../context/ThemeContext";

const Card = styled.article<{ themeMode: Theme }>`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 286px;
  padding: 32px 22px 15px;
  border: 1px solid
    ${({ themeMode }) => (themeMode === "dark" ? "#2e3542" : "#dce1e5")};
  border-radius: 13px;
  background: ${({ themeMode }) =>
    themeMode === "dark" ? "#191d24" : "white"};
`;

const Title = styled.h2<{ themeMode: Theme }>`
  margin: 0 0 10px;
  padding-right: 90px;
  font-size: 24px;
  letter-spacing: -0.6px;
  color: ${({ themeMode }) => (themeMode === "dark" ? "#f3f4f6" : "#111318")};
`;

const Description = styled.p<{ themeMode: Theme }>`
  max-width: 530px;
  margin: 0 0 12px;
  padding-right: 45px;
  font-size: 13px;
  line-height: 1.8;
  color: ${({ themeMode }) => (themeMode === "dark" ? "#b8c0cc" : "#111318")};
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
`;

const Tag = styled.span`
  padding: 5px 11px;
  border: 1px solid #b8d5ff;
  border-radius: 11px;
  color: #1677ff;
  font-size: 13px;
`;

const Deadline = styled.span`
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 7px 12px;
  border-radius: 11px;
  background: #ffa51f;
  color: white;
  font-size: 13px;
`;

const Duration = styled.span`
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 7px 12px;
  border-radius: 11px;
  background: #f3f8ff;
  color: #1677ff;
  font-size: 13px;
`;

const Ribbon = styled.div`
  position: absolute;
  right: 36px;
  top: 0;
  width: 82px;
  height: 106px;
  padding-top: 28px;
  text-align: center;
  background: #e7f4ff;
  color: #1677ff;
  font-size: 29px;
  font-weight: bold;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
  span {
    color: #a3cfff;
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 12px;
`;

const Action = styled(Link)`
  margin-left: auto;
  padding: 12px 24px;
  min-width: 130px;
  text-align: center;
  text-decoration: none;
  background: #1074f6;
  color: white;
  border-radius: 11px;
  font-size: 14px;
  font-weight: bold;
  &.retry {
    border: 1px solid #dce1e5;
    background: white;
    color: #222;
    font-weight: normal;
  }
`;

const Completed = styled.span`
  margin-left: auto;
  padding: 12px 15px;
  background: #00c647;
  color: white;
  border-radius: 11px;
  font-size: 14px;
  font-weight: bold;
`;

export function TestCard({ test }: { test: TestItem }) {
  const { theme } = useTheme();
  const date = new Date(test.deadline + "T00:00:00").toLocaleDateString(
    "ru-RU",
  );

  return (
    <Card themeMode={theme}>
      {test.score !== null && (
        <Ribbon aria-label={"Результат " + test.score + " из " + test.maxScore}>
          {test.score}
          <span>/{test.maxScore}</span>
        </Ribbon>
      )}
      <Title themeMode={theme}>{test.title}</Title>
      <Description themeMode={theme}>{test.description}</Description>
      <Row>
        {[test.organization, test.direction, test.course, ...test.tags].map(
          (tag) => (
            <Tag key={tag}>{tag}</Tag>
          ),
        )}
      </Row>
      <Row>
        <Deadline>
          <SmallIcon name="calendar" />
          {date}
        </Deadline>
        <Duration>
          <SmallIcon name="timer" />
          {test.durationMinutes} минут
        </Duration>
      </Row>
      <Footer>
        {test.status === "retry" && <Tag>↻ Можно пройти заново</Tag>}
        {test.status === "completed" ? (
          <Completed>Выполнено ✓</Completed>
        ) : (
          <Action
            to={"/student/tests/" + test.id}
            className={test.status === "retry" ? "retry" : ""}
          >
            {test.status === "retry" ? "Пройти заново ↻" : "Пройти"}
          </Action>
        )}
      </Footer>
    </Card>
  );
}

function SmallIcon({ name }: { name: "calendar" | "timer" }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {name === "calendar" ? (
        <>
          <rect x="4" y="5" width="16" height="16" rx="2" />
          <path d="M8 2v6m8-6v6M4 10h16m-12 5 3 3 5-5" />
        </>
      ) : (
        <>
          <circle cx="12" cy="14" r="8" />
          <path d="M9 2h6m-3 4v-4m0 9v5m7-11 2 2" />
        </>
      )}
    </svg>
  );
}
