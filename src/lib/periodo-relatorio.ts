/** Intervalo [inicio, fim] (datas ISO yyyy-mm-dd) para o filtro de período dos relatórios. null = sem limite. */
export function periodoRange(periodo: string, hoje: Date = new Date()): { inicio: string | null; fim: string | null } {
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const meses: Record<string, number> = { "1m": 1, "3m": 3, "6m": 6, "12m": 12 };
  if (meses[periodo]) {
    const d = new Date(hoje);
    d.setMonth(d.getMonth() - meses[periodo]);
    return { inicio: iso(d), fim: null };
  }
  if (periodo === "ano_atual") return { inicio: `${hoje.getFullYear()}-01-01`, fim: iso(hoje) };
  const m = /^ano_(\d{4})$/.exec(periodo);
  if (m) return { inicio: `${m[1]}-01-01`, fim: `${m[1]}-12-31` };
  return { inicio: null, fim: null };
}

export function dentroDoPeriodo(data: string | null | undefined, r: { inicio: string | null; fim: string | null }): boolean {
  if (!r.inicio && !r.fim) return true;
  if (!data) return false;
  const d = data.slice(0, 10);
  return (!r.inicio || d >= r.inicio) && (!r.fim || d <= r.fim);
}
