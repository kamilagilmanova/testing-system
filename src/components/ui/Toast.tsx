import styled from "@emotion/styled";
import { useTheme, type Theme } from "../../context/ThemeContext";
import type { ToastProps, ToastType } from "../../types/toast";

const ToastContainer = styled.div<{ type: ToastType }>`
  position: fixed;
  right: 24px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid
    ${({ type }) => (type === "success" ? "#86efac" : "#fca5a5")};
  background-color: ${({ type }) =>
    type === "success" ? "#f0fdf4" : "#fef2f2"};
  color: #111827;
`;

const Indicator = styled.span<{ type: ToastType }>`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background-color: ${({ type }) =>
    type === "success" ? "#16a34a" : "#dc2626"};
`;

const Message = styled.p`
  flex: 1;
  min-width: 0;
  font-size: 14px;
  line-height: 1.4;
`;

const CloseButton = styled.button`
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 8px;
  color: #4b5563;
  font-size: 18px;
  line-height: 1;
`;

export function Toast({ type, message, onClose }: ToastProps) {
  const role = type === "success" ? "status" : "alert";
  const indicatorSymbol = type === "success" ? "✓" : "✕";

  return (
    <ToastContainer type={type} role={role}>
      <Indicator type={type} aria-hidden="true">
        {indicatorSymbol}
      </Indicator>
      <Message>{message}</Message>
      <CloseButton
        type="button"
        aria-label="Закрыть уведомление"
        onClick={onClose}
      >
        ✕
      </CloseButton>
    </ToastContainer>
  );
}
