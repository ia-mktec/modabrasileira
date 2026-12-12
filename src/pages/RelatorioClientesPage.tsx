import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { PageLoading } from "@/components/shared/PageLoading";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { periodoRange, dentroDoPeriodo } from "@/lib/periodo-relatorio";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area,
} from "recharts";
import { Users, ShoppingBag, PackageCheck, Filter, X, TrendingUp, ArrowUpRight } from "lucide-react";

function KpiCard({ title, value, subtitle, icon: Icon }: {
  title: string; value: string; subtitle: string; icon: React.ElementType;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function monthsBack(n: number) {
  const d = new Date();
  d.setMonth(d.getMonth() - n);
  d.setHours(0, 0, 0, 0);
  return d;
}

const RelatorioClientesPage = () => {
  const { t } = useTranslation();
  const [periodo, setPeriodo] = useState("ano_atual");
  const [selectedClientes, setSelectedClientes] = useState<string[]>([]);
  const [clientes, setClientes] = useState<any[]>([]);
  const [ordens, setOrdens] = useState<any[]>([]);
  const [expedidasSet, setExpedidasSet] = useState<Set<string>>(new Set());
  const [recebidasSet, setRecebidasSet] = useState<Set<string>>(new Set());
  const [entreguesSet, setEntreguesSet] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async <T,>(table: string, columns: string): Promise<T[]> => {
      const PAGE = 1000;
      let from = 0;
      const all: T[] = [];
      while (true) {
        const { data, error } = await supabase.from(table as any).select(columns).range(from, from + PAGE - 1);
        if (error || !data) break;
        all.push(...(data as T[]));
        if (data.length < PAGE) break;
        from += PAGE;
      }
      return all;
    };
    (async () => {
      const [c, o, exp, rec, ent] = await Promise.all([
        fetchAll<any>("clientes", "id,razao_social,status"),
        fetchAll<any>("ordens_corte", "id,cliente_id,modelo_ref,quantidade_pecas,data_corte,status"),
        fetchAll<any>("expedicao", "ordem_corte_id"),
        fetchAll<any>("recebimento", "ordem_corte_id"),
        fetchAll<any>("entrega_cliente", "ordem_corte_id"),
      ]);
      setClientes(c);
      setOrdens(o);
      setExpedidasSet(new Set(exp.map((r: any) => r.ordem_corte_id).filter(Boolean)));
      setRecebidasSet(new Set(rec.map((r: any) => r.ordem_corte_id).filter(Boolean)));
      setEntreguesSet(new Set(ent.map((r: any) => r.ordem_corte_id).filter(Boolean)));
      setLoading(false);
    })();
  }, []);

  const range = useMemo(() => periodoRange(periodo), [periodo]);
  const anosDisponiveis = useMemo(() => {
    const set = new Set<number>();
    ordens.forEach((o) => { if (o.data_corte) set.add(Number(String(o.data_corte).slice(0, 4))); });
    return Array.from(set).filter((y) => y > 2000).sort((a, b) => b - a);
  }, [ordens]);

  const ordensPeriodo = useMemo(() => ordens.filter((o) => dentroDoPeriodo(o.data_corte, range)), [ordens, range]);

  const clienteById = useMemo(() => {
    const m = new Map<string, string>();
    clientes.forEach((c) => m.set(c.id, c.razao_social));
    return m;
  }, [clientes]);

  const allClienteNames = useMemo(() => {
    const set = new Set<string>();
    clientes.forEach((c) => { if (c.razao_social) set.add(c.razao_social); });
    ordensPeriodo.forEach((o) => {
      const name = clienteById.get(o.cliente_id) || (o.cliente_id ? t("reports.clientes.filtros.semCadastro") : t("reports.clientes.filtros.semCliente"));
      set.add(name);
    });
    return Array.from(set).sort();
  }, [clientes, ordensPeriodo, clienteById, t]);

  const isAllSelected = selectedClientes.length === 0;
  const activeFilter = isAllSelected ? allClienteNames : selectedClientes;

  const ordensFiltradas = useMemo(() => ordensPeriodo.filter((o) => {
    const name = clienteById.get(o.cliente_id) || (o.cliente_id ? t("reports.clientes.filtros.semCadastro") : t("reports.clientes.filtros.semCliente"));
    return activeFilter.includes(name);
  }), [ordensPeriodo, activeFilter, clienteById, t]);

  const pedidosPorCliente = useMemo(() => {
    const map = new Map<string, { cliente: string; ordens: number; pecas: number }>();
    ordensFiltradas.forEach((o) => {
      const name = clienteById.get(o.cliente_id) || (o.cliente_id ? t("reports.clientes.filtros.semCadastro") : t("reports.clientes.filtros.semCliente"));
      const cur = map.get(name) || { cliente: name, ordens: 0, pecas: 0 };
      cur.ordens += 1;
      cur.pecas += o.quantidade_pecas || 0;
      map.set(name, cur);
    });
    return Array.from(map.values()).sort((a, b) => b.pecas - a.pecas);
  }, [ordensFiltradas, clienteById, t]);

  const statusPedidos = useMemo(() => {
    const etapas = [
      { key: "Corte", color: "hsl(38, 92%, 50%)" },
      { key: "Produção", color: "hsl(217, 71%, 55%)" },
      { key: "Acabamento", color: "hsl(262, 60%, 55%)" },
      { key: "Entregue", color: "hsl(142, 71%, 35%)" },
    ];
    const counts: Record<string, number> = { Corte: 0, "Produção": 0, Acabamento: 0, Entregue: 0 };
    ordensFiltradas.forEach((o) => {
      let label = "Corte";
      if (entreguesSet.has(o.id)) label = "Entregue";
      else if (recebidasSet.has(o.id)) label = "Acabamento";
      else if (expedidasSet.has(o.id)) label = "Produção";
      counts[label] = (counts[label] || 0) + 1;
    });
    const total = ordensFiltradas.length || 1;
    return etapas
      .map((e) => ({
        name: e.key,
        value: Math.round((counts[e.key] / total) * 100),
        fill: e.color,
      }))
      .filter((e) => e.value > 0);
  }, [ordensFiltradas, expedidasSet, recebidasSet, entreguesSet]);

  const evolucaoMensal = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const buckets: Record<string, number> = {};
    ordensFiltradas.forEach((o) => {
      if (!o.data_corte) return;
      const d = new Date(o.data_corte);
      if (d > today) return; // ignora datas futuras
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      buckets[key] = (buckets[key] || 0) + (o.quantidade_pecas || 0);
    });
    return Object.entries(buckets)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => {
        const [y, m] = k.split("-");
        return { mes: new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("pt-BR", { month: "short", year: "2-digit" }), pecas: v };
      });
  }, [ordensFiltradas]);

  const topModelos = useMemo(() => {
    const map = new Map<string, { modelo: string; pecas: number; ordens: number }>();
    ordensFiltradas.forEach((o) => {
      if (!o.modelo_ref) return;
      const cur = map.get(o.modelo_ref) || { modelo: o.modelo_ref, pecas: 0, ordens: 0 };
      cur.pecas += o.quantidade_pecas || 0;
      cur.ordens += 1;
      map.set(o.modelo_ref, cur);
    });
    return Array.from(map.values()).sort((a, b) => b.pecas - a.pecas).slice(0, 10);
  }, [ordensFiltradas]);

  const totalPecas = pedidosPorCliente.reduce((s, c) => s + c.pecas, 0);
  const totalOrdens = pedidosPorCliente.reduce((s, c) => s + c.ordens, 0);
  const modelosUnicos = useMemo(() => {
    const set = new Set<string>();
    ordensFiltradas.forEach((o) => { if (o.modelo_ref) set.add(o.modelo_ref); });
    return set.size;
  }, [ordensFiltradas]);
  const clientesAtivos = useMemo(() => {
    const ativos = new Set<string>();
    clientes.forEach((c) => { if (c.status === "ativo") ativos.add(c.razao_social); });
    return activeFilter.filter((n) => ativos.has(n)).length;
  }, [clientes, activeFilter]);

  const toggleCliente = (name: string) => {
    setSelectedClientes((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]);
  };

  if (loading) {
    return <PageLoading message={t("reports.clientes.loading")} />;
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageHeader title={t("reports.clientes.title")} description={t("reports.clientes.description")} />
        <div className="flex items-center gap-2 flex-wrap">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                {isAllSelected ? t("reports.clientes.filtros.todosClientes") : t("reports.clientes.filtros.selecionados", { count: selectedClientes.length })}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-3" align="end">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{t("reports.clientes.filtros.filtrarClientes")}</span>
                  {!isAllSelected && (
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" onClick={() => setSelectedClientes([])}>{t("reports.clientes.filtros.limpar")}</Button>
                  )}
                </div>
                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {allClienteNames.length === 0 && (
                    <p className="text-xs text-muted-foreground">{t("reports.clientes.filtros.nenhumCliente")}</p>
                  )}
                  {allClienteNames.map((name) => (
                    <label key={name} className="flex items-center gap-2 cursor-pointer text-sm hover:text-primary transition-colors">
                      <Checkbox checked={selectedClientes.includes(name)} onCheckedChange={() => toggleCliente(name)} />
                      {name}
                    </label>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ano_atual">{t("reports.clientes.filtros.periodos.anoAtual", { defaultValue: "Este ano" })}</SelectItem>
              {anosDisponiveis.map((y) => (
                <SelectItem key={y} value={`ano_${y}`}>{t("reports.clientes.filtros.periodos.ano", { defaultValue: "Ano {{ano}}", ano: y })}</SelectItem>
              ))}
              <SelectItem value="1m">{t("reports.clientes.filtros.periodos.1m")}</SelectItem>
              <SelectItem value="3m">{t("reports.clientes.filtros.periodos.3m")}</SelectItem>
              <SelectItem value="6m">{t("reports.clientes.filtros.periodos.6m")}</SelectItem>
              <SelectItem value="12m">{t("reports.clientes.filtros.periodos.12m")}</SelectItem>
              <SelectItem value="all">{t("reports.clientes.filtros.periodos.all")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {!isAllSelected && (
        <div className="flex flex-wrap gap-2">
          {selectedClientes.map((name) => (
            <Badge key={name} variant="secondary" className="gap-1 cursor-pointer" onClick={() => toggleCliente(name)}>
              {name}
              <X className="w-3 h-3" />
            </Badge>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title={t("reports.clientes.kpi.clientesAtivos")} value={loading ? "—" : String(clientesAtivos)} subtitle={t("reports.clientes.kpi.cadastrados", { count: clientes.length })} icon={Users} />
        <KpiCard title={t("reports.clientes.kpi.ordens")} value={loading ? "—" : String(totalOrdens)} subtitle={t("reports.clientes.kpi.noPeriodo")} icon={ShoppingBag} />
        <KpiCard title={t("reports.clientes.kpi.pecas")} value={loading ? "—" : totalPecas.toLocaleString("pt-BR")} subtitle={t("reports.clientes.kpi.noPeriodo")} icon={PackageCheck} />
        <KpiCard title={t("reports.clientes.kpi.modelos")} value={loading ? "—" : String(modelosUnicos)} subtitle={t("reports.clientes.kpi.referencias")} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">{t("reports.clientes.charts.pecasPorCliente")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              {pedidosPorCliente.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground">{t("reports.clientes.charts.semDados")}</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pedidosPorCliente.slice(0, 10)} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 88%)" />
                    <XAxis dataKey="cliente" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: number) => v.toLocaleString("pt-BR")} />
                    <Bar dataKey="pecas" name={t("reports.clientes.charts.pecas")} fill="hsl(217, 71%, 55%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">{t("reports.clientes.charts.statusOrdens")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              {statusPedidos.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground">{t("reports.clientes.charts.semDados")}</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={statusPedidos.map((s) => ({ ...s, name: t(`reports.clientes.etapas.${s.name}`, { defaultValue: s.name }) }))} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                      {statusPedidos.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip formatter={(v: number) => `${v}%`} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">{t("reports.clientes.charts.evolucaoMensal")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              {evolucaoMensal.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground">{t("reports.clientes.charts.semDados")}</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={evolucaoMensal} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="gradPecas" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(217, 71%, 55%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(217, 71%, 55%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 88%)" />
                    <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: number) => v.toLocaleString("pt-BR")} />
                    <Area type="monotone" dataKey="pecas" name={t("reports.clientes.charts.pecas")} stroke="hsl(217, 71%, 55%)" fill="url(#gradPecas)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">{t("reports.clientes.charts.topModelos")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] overflow-y-auto">
              {topModelos.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground">{t("reports.clientes.charts.semDados")}</div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card">
                    <tr className="border-b text-muted-foreground">
                      <th className="text-left py-2 font-medium">{t("reports.clientes.table.referencia")}</th>
                      <th className="text-right py-2 font-medium">{t("reports.clientes.table.ordens")}</th>
                      <th className="text-right py-2 font-medium">{t("reports.clientes.table.pecas")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topModelos.map((m) => (
                      <tr key={m.modelo} className="border-b last:border-0">
                        <td className="py-2 font-mono text-xs">{m.modelo}</td>
                        <td className="py-2 text-right">{m.ordens}</td>
                        <td className="py-2 text-right">{m.pecas.toLocaleString("pt-BR")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">{t("reports.clientes.resumo.titulo", { defaultValue: "Resumo por cliente" })}</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="text-left py-2 font-medium">{t("reports.clientes.resumo.cliente", { defaultValue: "Cliente" })}</th>
                <th className="text-right py-2 font-medium">{t("reports.clientes.table.ordens")}</th>
                <th className="text-right py-2 font-medium">{t("reports.clientes.table.pecas")}</th>
              </tr>
            </thead>
            <tbody>
              {activeFilter.map((name) => {
                const r = pedidosPorCliente.find((p) => p.cliente === name);
                return (
                  <tr key={name} className="border-b">
                    <td className="py-2">{name}</td>
                    <td className="py-2 text-right">{r?.ordens ?? 0}</td>
                    <td className="py-2 text-right">{(r?.pecas ?? 0).toLocaleString("pt-BR")}</td>
                  </tr>
                );
              })}
              <tr className="font-bold">
                <td className="py-2">{t("reports.clientes.resumo.total", { defaultValue: "Total" })}</td>
                <td className="py-2 text-right">{totalOrdens}</td>
                <td className="py-2 text-right">{totalPecas.toLocaleString("pt-BR")}</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default RelatorioClientesPage;
