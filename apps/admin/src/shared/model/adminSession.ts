const storageKey = "moaskkyo.admin.session";

interface AdminSession {
  accessToken: string;
  expiresAt: number;
  name: string;
  schoolName: string;
}

export function readAdminSession(): AdminSession | null {
  try {
    const session: AdminSession | null = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (
      session &&
      typeof session.accessToken === "string" && session.accessToken &&
      typeof session.expiresAt === "number" && session.expiresAt > Date.now() &&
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
