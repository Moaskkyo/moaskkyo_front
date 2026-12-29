import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { useEffect } from "react";
import { colors } from "@/shared/styles/colors";
import { useToastStore, type ToastTone } from "./toastStore";

const VISIBLE_MS = 2200;

/** 화면 위 가운데에 잠깐 떴다가 사라지는 알림. 앱에 한 번만 둔다. */
export default function Toaster() {
  const toast = useToastStore((state) => state.toast);
  const hide = useToastStore((state) => state.hide);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => hide(toast.id), VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [toast, hide]);

  return (
    <Region role="status" aria-live="polite">
      {toast && (
        <Pill key={toast.id}>
          <Icon $tone={toast.tone} aria-hidden="true">
            {toast.tone === "success" ? "✓" : "!"}
          </Icon>
          {toast.message}
        </Pill>
      )}
    </Region>
  );
}

const rise = keyframes`
  0% { opacity: 0; transform: translateY(-16px) scale(0.96); }
  12% { opacity: 1; transform: translateY(0) scale(1); }
  88% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-8px) scale(0.98); }
`;

const Region = styled.div`
  position: fixed;
  left: 50%;
  top: 24px;
  z-index: 200;
  translate: -50% 0;
  pointer-events: none;
`;

const Pill = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px 12px 14px;
  border-radius: 999px;
  background-color: ${colors.textStrong};
  color: ${colors.surface};
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 12px 32px ${colors.shadow};
  animation: ${rise} ${VISIBLE_MS}ms ease-out forwards;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Icon = styled.span<{ $tone: ToastTone }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: ${({ $tone }) => ($tone === "success" ? colors.success : colors.danger)};
  color: #ffffff;
  font-size: 13px;
  line-height: 1;

  html:is([data-theme="dark"], [data-theme="allBlack"], [data-theme="blackGold"]) & {
    color: ${colors.onPrimary};
  }
`;
