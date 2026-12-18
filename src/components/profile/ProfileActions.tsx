import styled from "@emotion/styled";
import { useTheme, type Theme } from "../../context/ThemeContext";

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
`;

const Button = styled.button<{ themeMode: Theme }>`
  height: 40px;
  padding: 0 20px;
  border-radius: 10px;
  border: 1px solid
    ${({ themeMode }) => (themeMode === "dark" ? "#2f3644" : "#d0d5dd")};
  background-color: ${({ themeMode }) =>
    themeMode === "dark" ? "#1d222b" : "#ffffff"};
  color: ${({ themeMode }) => (themeMode === "dark" ? "#9ca3af" : "#6b7280")};
  font-size: 14px;
  font-weight: 500;
`;

export function ProfileActions() {
  const { theme } = useTheme();
  return (
    <Row>
      <Button type="button" disabled themeMode={theme}>
        Поменять фото
      </Button>
      <Button type="button" disabled themeMode={theme}>
        Изменить пароль
      </Button>
    </Row>
  );
}
