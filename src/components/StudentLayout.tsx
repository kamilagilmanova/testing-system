import { Outlet, NavLink, useNavigate } from "react-router";
import { Icon } from "../icons/icons";
import styled from "@emotion/styled";
import { useAuth } from "../context/AuthContext";
import { useTheme, type Theme } from "../context/ThemeContext";

const Shell = styled.div<{ themeMode: Theme }>`
  min-height: 100vh;
  display: flex;
  background-color: ${({ themeMode }) =>
    themeMode === "dark" ? "#111318" : "#fafafa"};
  color: ${({ themeMode }) => (themeMode === "dark" ? "#f3f4f6" : "#111318")};

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside<{ themeMode: Theme }>`
  width: 240px;
  flex-shrink: 0;
  min-height: 100vh;
  padding: 27px 16px;
  display: flex;
  flex-direction: column;
  background-color: ${({ themeMode }) =>
    themeMode === "dark" ? "#191d24" : "#fff"};
  color: ${({ themeMode }) => (themeMode === "dark" ? "#f3f4f6" : "#111318")};
  border-radius: 0 12px 12px 0;

  @media (max-width: 600px) {
    width: 100%;
    min-height: auto;
    border-radius: 0;
  }
`;

const Logo = styled.h2`
  margin-bottom: 22px;
  color: #1672f7;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -1px;
  margin-top: 0;
`;

const StyledLink = styled(NavLink)<{ themeMode: Theme }>`
  height: 44px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border-radius: 10px;
  text-decoration: none;
  color: ${({ themeMode }) => (themeMode === "dark" ? "#e5e7eb" : "#111318")};
  font-size: 14px;

  &:hover {
    background-color: ${({ themeMode }) =>
      themeMode === "dark" ? "#242a34" : "#f3f4f6"};
  }

  &.active {
    background-color: #e7f4ff;
    color: #006fff;
  }

  &:focus-visible {
    outline: 2px solid #1672f7;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ThemeToggleButton = styled.button<{ themeMode: Theme }>`
  margin-top: 16px;
  height: 40px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  border: 1px solid
    ${({ themeMode }) => (themeMode === "dark" ? "#333a47" : "#d0d5dd")};
  background-color: ${({ themeMode }) =>
    themeMode === "dark" ? "#232832" : "#ffffff"};
  color: ${({ themeMode }) => (themeMode === "dark" ? "#f3f4f6" : "#111318")};
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    background-color: ${({ themeMode }) =>
      themeMode === "dark" ? "#2c323f" : "#f9fafb"};
  }

  &:focus-visible {
    outline: 2px solid #1672f7;
    outline-offset: 2px;
  }
`;

const Main = styled.main<{ themeMode: Theme }>`
  flex: 1;
  min-width: 0;
  padding: 26px 36px;
  background-color: ${({ themeMode }) =>
    themeMode === "dark" ? "#111318" : "#fafafa"};
  color: ${({ themeMode }) => (themeMode === "dark" ? "#f3f4f6" : "#111318")};
`;

const TopBar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
`;

const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  background-color: #ffffff;
  color: #111318;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: #f9fafb;
    border-color: #b8c0cc;
  }

  &:active {
    background-color: #f2f4f7;
  }

  &:focus-visible {
    outline: 2px solid #1672f7;
    outline-offset: 2px;
  }
`;

export function StudentLayout() {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <Shell themeMode={theme}>
      <Sidebar themeMode={theme}>
        <Logo>ПАЗЛ &amp; [КОД]</Logo>
        <Nav>
          <StyledLink to="/student/tests" themeMode={theme}>
            <Icon name="tests"></Icon>
            Тестирования
          </StyledLink>
          <StyledLink to="/student/stats" themeMode={theme}>
            <Icon name="statistics"></Icon>
            Статистика
          </StyledLink>
          <StyledLink to="/student/profile" themeMode={theme}>
            <Icon name="profile"></Icon>
            Профиль
          </StyledLink>
        </Nav>
        <ThemeToggleButton
          type="button"
          themeMode={theme}
          onClick={toggleTheme}
        >
          {theme === "light" ? "Тёмная тема" : "Светлая тема"}
        </ThemeToggleButton>
      </Sidebar>

      <Main themeMode={theme}>
        <TopBar>
          <LogoutButton type="button" onClick={handleLogout}>
            <Icon name="logout" />
            Выйти
          </LogoutButton>
        </TopBar>
        <Outlet />
      </Main>
    </Shell>
  );
}
