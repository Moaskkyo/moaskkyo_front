import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styled from "@emotion/styled";

export function useStatusToast() {
  const [statusMessage, setStatusMessage] = useState("");
  useEffect(() => {
    if (!statusMessage) return;
    const timeout = window.setTimeout(() => setStatusMessage(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [statusMessage]);
  const toast = statusMessage && createPortal(<Bubble role="status">{statusMessage}</Bubble>, document.body);
  return { toast, setStatusMessage };
}

const Bubble = styled.p`
  position: fixed; bottom: calc(64px + env(safe-area-inset-bottom, 0px)); left: 50%; transform: translateX(-50%); z-index: 1000;
  width: max-content; max-width: calc(100vw - 32px); box-sizing: border-box; margin: 0;
  padding: 12px 24px; border-radius: 999px; background: rgba(26, 36, 55, 0.85); color: white;
  font-size: 14px; line-height: 1.5; text-align: center; overflow-wrap: anywhere;
  box-shadow: 0 4px 16px rgba(26, 36, 55, 0.15); pointer-events: none;
  @media (prefers-reduced-motion: no-preference) {
    animation: teacher-status-fade 3s ease both;
    @keyframes teacher-status-fade { 0%, 100% { opacity: 0; } 6%, 92% { opacity: 1; } }
  }
`;
