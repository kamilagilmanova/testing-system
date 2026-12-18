import styled from "@emotion/styled";
import { useTheme, type Theme } from "../context/ThemeContext";
import { useState } from "react";
import { Profile } from "../data/profile";
import { ProfileCard } from "../components/profile/ProfileCard";
import { Toast } from "../components/ui/Toast";
import type { ToastData } from "../types/toast"; 

const PageWrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
`;

const PageHeader = styled.div<{ themeMode: Theme }>`
  padding-bottom: 14px;
  border-bottom: 1px solid;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: 32px;
  line-height: 1.2;
  font-weight: 700;
  color: #1672f7;
`;

const Demo = styled.div<{ themeMode: Theme }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px dashed
    ${({ themeMode }) => (themeMode === "dark" ? "#2a303c" : "#d1d5db")};
`;

const DemoButton = styled.button<{
  variant: "success" | "error";
}>`
  height: 38px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  ${({ variant }) => (variant === "success" ? "#86efac" : "#fca5a5")};
  background-color: ${({ variant }) =>
    variant === "success" ? "#f0fdf4" : "#fef2f2"};
  color: ${({ variant }) => (variant === "success" ? "#166534" : "#991b1b")};
`;

export function ProfilePage() {
  const { theme } = useTheme();
  const [toast, setToast] = useState<ToastData | null>(null);

  function handleShowSuccess() {
    setToast({
      type: "success",
      message: "Демонстрационное действие выполнено",
    });
  }

  function handleShowError() {
    setToast({
      type: "error",
      message: "Не удалось выполнить демонстрационное действие",
    });
  }

  function handleCloseToast() {
    setToast(null);
  }

  return (
    <PageWrapper>
      <PageHeader themeMode={theme}>
        <PageTitle>Профиль</PageTitle>
      </PageHeader>

      <ProfileCard profile={Profile}></ProfileCard>

      <Demo themeMode={theme}>
        <DemoButton type="button" variant="success" onClick={handleShowSuccess}>
          Показать успех
        </DemoButton>
        <DemoButton type="button" variant="error" onClick={handleShowError}>
          Показать ошибку
        </DemoButton>
      </Demo>

      {toast ? (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={handleCloseToast}
        />
      ) : null}
    </PageWrapper>
  );
}
