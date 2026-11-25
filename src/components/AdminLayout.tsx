import { Outlet } from "react-router";
import styled from "@emotion/styled";

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  background-color: #f4f5f7;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside`
  width: 260px;
  flex-shrink: 0;
  min-height: 100vh;
  padding: 28px 20px;
  background-color: #ffffff;
  border-right: 1px solid #e5e7eb;

  @media (max-width: 600px) {
    width: 100%;
    min-height: auto;
    border-right: none;
    border-bottom: 1px solid #e5e7eb;
  }
`;

const Title = styled.h2`
  font-size: 21px;
  font-weight: 700;
  color: #1672f7;
  margin-bottom: 24px;
`;

const NavigationPlaceholder = styled.p`
  font-size: 14px;
  color: #888888;
`;

const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: 32px;
`;

export function AdminLayout() {
  return (
    <Shell>
      <Sidebar>
        <Title>Панель администратора</Title>
        <NavigationPlaceholder>Здесь будет навигация</NavigationPlaceholder>
      </Sidebar>

      <Main>
        <Outlet />
      </Main>
    </Shell>
  );
}
