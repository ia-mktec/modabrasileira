/**
 * Rascunho automático dos formulários, guardado no navegador do usuário.
 * Protege o que está sendo digitado caso a tela seja recarregada ou fechada.
 */
const PREFIX = "mktec:rascunho:";
export const DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export const draftKey = (userId: string, screen: string) => `${PREFIX}${userId}:${screen}`;

export function writeDraft<T>(key: string, value: T, now = Date.now()): boolean {
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: now, value }));
    return true;
  } catch {
    return false;
  }
}

export function readDraft<T>(key: string, now = Date.now()): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.savedAt !== "number" || now - parsed.savedAt > DRAFT_MAX_AGE_MS) {
      localStorage.removeItem(key);
      return null;
    }
    return (parsed.value ?? null) as T | null;
  } catch {
    return null;
  }
}

export function removeDraft(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
