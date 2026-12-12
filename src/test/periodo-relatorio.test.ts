import { describe, it, expect } from "vitest";
import { periodoRange, dentroDoPeriodo } from "@/lib/periodo-relatorio";

const hoje = new Date(2026, 11, 12);
describe("periodoRange", () => {
  it("este ano inclui janeiro (Susu) até hoje", () => {
    const r = periodoRange("ano_atual", hoje);
    expect(dentroDoPeriodo("2026-01-04", r)).toBe(true);
    expect(dentroDoPeriodo("2025-12-31", r)).toBe(false);
  });
  it("ano específico limita ao ano", () => {
    const r = periodoRange("ano_2025", hoje);
    expect(dentroDoPeriodo("2025-06-01", r)).toBe(true);
    expect(dentroDoPeriodo("2026-01-01", r)).toBe(false);
  });
  it("6 meses exclui maio", () => {
    expect(dentroDoPeriodo("2026-05-12", periodoRange("6m", hoje))).toBe(false);
  });
});
