import styled from "@emotion/styled";
import type { Role } from "../types";
import { useState, type SubmitEvent } from "react";
import { useNavigate, Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Icon } from "../icons/icons";

const PageWrapper = styled.main`
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  background-color: #ffffff;
`;

const AuthCard = styled.div`
  width: 100%;
  max-width: 420px;
  padding: 36px 32px;
  background-color: #ffffff;
  border: 1px solid #e6e8ec;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(17, 19, 24, 0.04);
`;

const Title = styled.h1`
  margin-bottom: 24px;
  text-align: center;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  color: #111318;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #3a3f4a;
`;

const InputWrapper = styled.div`
  position: relative;
  display: block;
  width: 100%;
`;

const Input = styled.input<{ hasError?: boolean; hasToggle?: boolean }>`
  display: block;
  width: 100%;
  height: 42px;
  padding: ${({ hasToggle }) => (hasToggle ? "0 40px 0 12px" : "0 12px")};
  font-size: 14px;
  color: ${({ hasError }) => (hasError ? "#d93025" : "#111318")};
  background-color: #ffffff;
  border: 1px solid ${({ hasError }) => (hasError ? "#f28b82" : "#d0d5dd")};
  border-radius: 8px;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &::placeholder {
    color: #9aa0a6;
  }

  &:focus {
    border-color: ${({ hasError }) => (hasError ? "#d93025" : "#3b82f6")};
    box-shadow: 0 0 0 3px
      ${({ hasError }) =>
        hasError ? "rgba(217, 48, 37, 0.12)" : "rgba(59, 130, 246, 0.15)"};
  }
`;

const TogglePasswordButton = styled.button`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: #8a9099;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: #111318;
    background-color: #f3f4f6;
  }

  &:focus-visible {
    outline: 2px solid #3b82f6;
  }
`;

const ErrorText = styled.p`
  margin-top: -4px;
  font-size: 12px;
  line-height: 1.4;
  color: #6b7280;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 42px;
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  transition:
    background-color 0.15s ease,
    transform 0.05s ease;

  &:hover {
    background-color: #2563eb;
  }

  &:active {
    background-color: #1d4ed8;
  }

  &:focus-visible {
    outline: 2px solid #1d4ed8;
    outline-offset: 2px;
  }
`;

export function LoginPage() {
  const { role, login } = useAuth();

  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (role) {
    return <Navigate to={role === "admin" ? "/admin" : "/student/tests"} />;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    let nextRole: Role;
    if (username === "student" && password === "12345") {
      nextRole = "student";
    } else if (username === "admin" && password === "12345") {
      nextRole = "admin";
    } else {
      setError("Неверный логин или пароль");
      return;
    }
    setError("");
    login(nextRole);
    navigate(nextRole === "admin" ? "/admin" : "/student/tests", {
      replace: true,
    });
  }
  return (
    <PageWrapper>
      <AuthCard>
        <Title>Добро пожаловать!</Title>
        <Form onSubmit={handleSubmit}>
          <FieldGroup>
            <Label htmlFor="username">Логин</Label>
            <InputWrapper>
              <Input
                type="text"
                value={username}
                id="username"
                required
                onChange={(event) => setUsername(event.target.value)}
              />
            </InputWrapper>
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="password">Пароль</Label>
            <InputWrapper>
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                id="password"
                hasError={Boolean(error)}
                hasToggle
                required
                onChange={(event) => setPassword(event.target.value)}
              />
              <TogglePasswordButton
                type="button"
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <Icon name={showPassword ? "eye" : "eyeOff"} />
              </TogglePasswordButton>
            </InputWrapper>
          </FieldGroup>

          {error && <ErrorText>{error}</ErrorText>}

          <SubmitButton type="submit">Войти</SubmitButton>
        </Form>
      </AuthCard>
    </PageWrapper>
  );
}
