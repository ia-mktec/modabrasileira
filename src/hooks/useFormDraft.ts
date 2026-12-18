import { useCallback, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { draftKey, readDraft, removeDraft, writeDraft } from "@/lib/form-draft";

interface Options<T> {
  /** Nome da tela (um rascunho por tela e por usuário). */
  screen: string;
  /** Tudo o que precisa ser recuperado. Deve ser serializável em JSON. */
  value: T;
  /** Formulário em branco: nada a guardar. */
  isEmpty: (v: T) => boolean;
  /** Reaplica o rascunho nos campos da tela. */
  restore: (v: T) => void;
  /** Só restaura/guarda quando true (ex.: listas de apoio já carregadas, usuário pode editar). */
  enabled?: boolean;
  /** Permite recusar a restauração (ex.: a tela foi aberta para outro registro). */
  shouldRestore?: (v: T) => boolean;
  onRestored?: () => void;
}

/**
 * Salva automaticamente o preenchimento da tela e o recupera ao reabrir.
 * `markClean()` deve ser chamado depois de salvar ou de carregar um registro
 * já existente: a partir dali só novas alterações viram rascunho.
 */
export function useFormDraft<T>({ screen, value, isEmpty, restore, enabled = true, shouldRestore, onRestored }: Options<T>) {
  const { user } = useAuth();
  const key = user ? draftKey(user.id, screen) : null;
  const json = JSON.stringify(value);

  const startedRef = useRef(false);
  const skipNextRef = useRef(false);
  const baselineRef = useRef<string | null>(null);
  const settleUntilRef = useRef(0);
  const jsonRef = useRef(json);
  jsonRef.current = json;
  const keyRef = useRef(key);
  keyRef.current = key;

  // Restaura uma única vez, quando a tela está pronta.
  useEffect(() => {
    if (!enabled || !key || startedRef.current) return;
    startedRef.current = true;
    const draft = readDraft<T>(key);
    if (draft && !isEmpty(draft) && (!shouldRestore || shouldRestore(draft))) {
      skipNextRef.current = true;
      restore(draft);
      onRestored?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, key]);

  // Guarda a cada alteração.
  useEffect(() => {
    if (!enabled || !key || !startedRef.current) return;
    if (skipNextRef.current) {
      skipNextRef.current = false;
      return;
    }
    if (Date.now() < settleUntilRef.current) {
      baselineRef.current = json;
      removeDraft(key);
      return;
    }
    if (json === baselineRef.current || isEmpty(value)) {
      removeDraft(key);
      return;
    }
    writeDraft(key, value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [json, enabled, key]);

  const markClean = useCallback(() => {
    baselineRef.current = jsonRef.current;
    settleUntilRef.current = Date.now() + 1000;
    if (keyRef.current) removeDraft(keyRef.current);
  }, []);

  const peekDraft = useCallback((): T | null => (keyRef.current ? readDraft<T>(keyRef.current) : null), []);

  return { markClean, peekDraft };
}
