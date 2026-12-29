import { create } from "zustand";

export type ToastTone = "success" | "error";

export interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastState {
  toast: Toast | null;
  show: (message: string, tone?: ToastTone) => void;
  hide: (id: number) => void;
}

let nextId = 0;

/** 화면에는 토스트 하나만 띄운다. 새 알림이 오면 이전 알림을 바꿔 끼운다. */
export const useToastStore = create<ToastState>()((set) => ({
  toast: null,
  show: (message, tone = "success") => {
    nextId += 1;
    set({ toast: { id: nextId, message, tone } });
  },
  hide: (id) => set((state) => (state.toast?.id === id ? { toast: null } : state)),
}));

/** React 밖에서도 부를 수 있는 알림 함수 */
export const showToast = (message: string, tone?: ToastTone) =>
  useToastStore.getState().show(message, tone);
