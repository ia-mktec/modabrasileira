import { describe, it, expect, beforeEach } from "vitest";
import { DRAFT_MAX_AGE_MS, draftKey, readDraft, removeDraft, writeDraft } from "@/lib/form-draft";

describe("rascunho automático de formulário", () => {
  beforeEach(() => localStorage.clear());

  it("recupera o que foi preenchido depois de a tela recarregar", () => {
    const key = draftKey("u1", "corte");
    writeDraft(key, { numero: "261500", gradeRows: [{ cor: "Amaranto", quantidades: { P: "10" } }] });
    expect(readDraft(key)).toEqual({ numero: "261500", gradeRows: [{ cor: "Amaranto", quantidades: { P: "10" } }] });
  });

  it("mantém rascunhos separados por usuário e por tela", () => {
    writeDraft(draftKey("u1", "corte"), { numero: "1" });
    expect(readDraft(draftKey("u2", "corte"))).toBeNull();
    expect(readDraft(draftKey("u1", "modelos"))).toBeNull();
  });

  it("some depois de salvo/limpo e expira após 7 dias", () => {
    const key = draftKey("u1", "corte");
    writeDraft(key, { numero: "1" });
    removeDraft(key);
    expect(readDraft(key)).toBeNull();
    writeDraft(key, { numero: "1" }, 0);
    expect(readDraft(key, DRAFT_MAX_AGE_MS + 1)).toBeNull();
  });
});
