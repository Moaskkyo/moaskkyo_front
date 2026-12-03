const storageKey = "moaskkyo.admin.session";

export interface AdminSession {
  accessToken: string;
  expiresAt: number;
  refreshToken: string;
  refreshExpiresAt: number;
  name: string;
  schoolName: string;
  atptCode?: string;
  schoolCode?: string;
}

export function readAdminSession(): AdminSession | null {
  try {
    const session: AdminSession | null = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (
      session &&
      typeof session.accessToken === "string" && session.accessToken &&
      typeof session.expiresAt === "number" &&
      typeof session.refreshToken === "string" && session.refreshToken &&
      typeof session.refreshExpiresAt === "number" && session.refreshExpiresAt > Date.now() &&
      typeof session.name === "string" && typeof session.schoolName === "string"
    ) {
      return session;
    }
  } catch {
    return null;
  }
  return null;
}

export function saveAdminSession(session: AdminSession) {
  sessionStorage.setItem(storageKey, JSON.stringify(session));
}

export function clearAdminSession() {
  sessionStorage.removeItem(storageKey);
}
