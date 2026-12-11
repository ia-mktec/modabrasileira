import { useEffect, useState } from "react";
import { formatDateBR } from "@/lib/utils";
import { PageLoading } from "@/components/shared/PageLoading";
import { StorageImage } from "@/components/shared/StorageImage";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Printer, ArrowLeft, Shirt, History } from "lucide-react";
import { PedidoHistoricoDialog } from "@/components/shared/PedidoHistoricoDialog";
import { useAuth } from "@/contexts/AuthContext";
import { canAccessRoute } from "@/lib/permissions";

interface PedidoData {
  numero_pedido: string;
  modelo_ref: string;
  cliente: string | null;
  tecido: string | null;
  cor: string | null;
  data_pedido: string;
  status_kanban: string;
  piloto_entregue: boolean | null;
  consumo_tecido: number | null;
  observacoes: string | null;
}

interface ModeloData {
  id: string;
  referencia: string;
  modelo: string | null;
  descricao: string | null;
  tecido_principal: string | null;
  consumo_metros: number | null;
  consumo_gramas: number | null;
  entretela: boolean | null;
  entretela_descricao: string | null;
  entretela_quantidade: number | null;
  entretela_consumo_peca: number | null;
  forro_tecido2: boolean | null;
  forro_tecido2_descricao: string | null;
  forro_tecido2_quantidade: number | null;
  forro_tecido2_consumo_peca: number | null;
  imagem_url: string | null;
  imagem_costas_url: string | null;
  arquivo_modelagem_url: string | null;
  foto_cliente_1_url: string | null;
  foto_cliente_2_url: string | null;
}

const yellowReadonly =
  "h-9 w-full flex items-center px-3 rounded-md border bg-[hsl(48,100%,88%)] text-[hsl(220,15%,15%)] border-[hsl(48,80%,60%)] text-sm";

function Field({ label, value }: { label: string; value: any }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs font-semibold">{label}</Label>
      <div className={yellowReadonly}>
        <span className="truncate">{value ?? "—"}</span>
      </div>
    </div>
  );
}

const statusLabel: Record<string, string> = {
  pendente: "Pendente",
  em_corte: "Em Corte",
  em_producao: "Em Produção",
  recebido: "Recebido",
  entregue: "Entregue",
};

export default function FichaPedidoPage() {
  const { numero } = useParams<{ numero: string }>();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState<PedidoData | null>(null);
  const [modelo, setModelo] = useState<ModeloData | null>(null);
  const [aviamentos, setAviamentos] = useState<any[]>([]);
  
  const [gradacao, setGradacao] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [histOpen, setHistOpen] = useState(false);
  const { roles } = useAuth();
  const canViewHistorico = canAccessRoute("/pedidos/historico", roles);

  useEffect(() => {
    if (!numero) return;
    (async () => {
      setLoading(true);
      const { data: pData } = await supabase
        .from("modelo_pedidos")
        .select("*")
        .eq("numero_pedido", numero)
        .limit(1)
        .maybeSingle();

      if (!pData) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setPedido(pData as any);

      const { data: mData } = await supabase
        .from("modelos")
        .select("*")
        .eq("referencia", pData.modelo_ref)
        .limit(1)
        .maybeSingle();

      // Aviamentos por pedido (preferencial). Fallback para aviamentos do modelo.
      const { data: avsPedido } = await supabase
        .from("aviamentos_pedido" as any)
        .select("*")
        .eq("numero_pedido", numero);

      if (avsPedido && avsPedido.length > 0) {
        setAviamentos(
          avsPedido.map((a: any) => ({
            descricao: a.descricao_item,
            unidade: a.tipo,
            quantidade: a.partes_qtde,
          }))
        );
      }

      if (mData) {
        setModelo(mData as any);
        if (!avsPedido || avsPedido.length === 0) {
          const { data: avsModelo } = await supabase
            .from("modelo_aviamentos" as any)
            .select("*")
            .eq("modelo_id", mData.id)
            .order("ordem");
          setAviamentos(avsModelo || []);
        }
      }

      // Gradação por pedido (preferencial). Fallback para gradação do modelo se não houver.
      const { data: grsPedido } = await supabase
        .from("modelo_gradacao" as any)
        .select("*")
        .eq("numero_pedido", numero)
        .order("ordem");

      if (grsPedido && grsPedido.length > 0) {
        setGradacao(grsPedido);
      } else if (mData) {
        const { data: grsModelo } = await supabase
          .from("modelo_gradacao" as any)
          .select("*")
          .eq("modelo_id", mData.id)
          .order("ordem");
        setGradacao(grsModelo || []);
      }

      setLoading(false);
    })();
  }, [numero]);

  if (loading) {
    return <PageLoading message="Carregando ficha..." />;
  }

  if (notFound || !pedido) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-muted-foreground">Pedido não encontrado.</p>
        <Button variant="outline" onClick={() => navigate("/pedidos")}>
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Button>
      </div>
    );
  }


  return (
    <div className="p-4 md:p-6 space-y-4 print:p-2 max-w-[1200px] mx-auto">
      {/* Action bar */}
      <div className="flex justify-between items-center print:hidden">
        <Button variant="outline" size="sm" onClick={() => navigate("/pedidos")}>
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Button>
        <div className="flex gap-2">
          {canViewHistorico && (
            <Button variant="outline" size="sm" onClick={() => setHistOpen(true)}>
              <History className="w-4 h-4" /> Histórico do Pedido
            </Button>
          )}
          <Button size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4" /> Imprimir / Salvar PDF
          </Button>
        </div>
      </div>

      <PedidoHistoricoDialog
        numeroPedido={pedido.numero_pedido}
        open={histOpen}
        onOpenChange={setHistOpen}
      />

      {/* Header */}
      <div className="bg-[hsl(217,71%,25%)] text-[hsl(0,0%,100%)] rounded-t-lg px-6 py-3 text-center">
        <h1 className="text-xl md:text-2xl font-bold tracking-wide font-mono">
          FICHA DE PEDIDO — {pedido.numero_pedido}
        </h1>
      </div>

      {/* Header fields */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <Field label="Referência" value={pedido.modelo_ref} />
            <Field label="Modelo" value={modelo?.modelo || modelo?.descricao} />
            <div className="col-span-2">
              <Field label="Nº de Pedido" value={pedido.numero_pedido} />
            </div>
            <Field label="Tecido" value={pedido.tecido || modelo?.tecido_principal} />
            <Field label="Cor" value={pedido.cor} />
            <Field label="Cliente" value={pedido.cliente} />
            <Field
              label="Piloto Entregue?"
              value={pedido.piloto_entregue === true ? "SIM" : pedido.piloto_entregue === false ? "NÃO" : "—"}
            />
            <Field
              label="Data do Pedido"
              value={pedido.data_pedido ? formatDateBR(pedido.data_pedido) : null}
            />
            <Field label="Status" value={statusLabel[pedido.status_kanban] || pedido.status_kanban} />
          </div>
        </CardContent>
      </Card>

      {/* Imagem + Aviamentos/Serviços */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <Card className="flex items-stretch justify-center min-h-[280px] overflow-hidden">
            {modelo?.imagem_url || modelo?.imagem_costas_url ? (
              <div className={`grid ${modelo?.imagem_costas_url ? "grid-cols-2" : "grid-cols-1"} gap-2 w-full`}>
                {modelo?.imagem_url && (
                  <StorageImage src={modelo.imagem_url} alt="Modelo - Frente" className="w-full h-full object-contain p-2 max-h-[400px]" />
                )}
                {modelo?.imagem_costas_url && (
                  <StorageImage src={modelo.imagem_costas_url} alt="Modelo - Costas" className="w-full h-full object-contain p-2 max-h-[400px]" />
                )}
              </div>
            ) : (
              <div className="text-center text-muted-foreground space-y-2 py-8">
                <Shirt className="w-16 h-16 mx-auto opacity-30" />
                <p className="text-sm">Sem imagem</p>
              </div>
            )}
          </Card>
          {modelo?.arquivo_modelagem_url && (
            <Card>
              <CardContent className="p-4">
                <h3 className="text-sm font-bold mb-2">ARQUIVO MODELAGEM APROVADA</h3>
                <a
                  href={modelo.arquivo_modelagem_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-primary underline break-all"
                >
                  {modelo.arquivo_modelagem_url.split("/").pop()}
                </a>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          {/* Aviamentos */}
          <Card>
            <div className="bg-[hsl(199,89%,30%)] text-[hsl(0,0%,100%)] px-4 py-1.5 rounded-t-lg">
              <h3 className="text-sm font-bold tracking-wide text-center">AVIAMENTOS</h3>
            </div>
            <CardContent className="p-0">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left py-2 px-3 font-semibold">DESCRIÇÃO</th>
                    <th className="text-center py-2 px-3 font-semibold w-20">UNIDADE</th>
                    <th className="text-center py-2 px-3 font-semibold w-24">QTDE</th>
                  </tr>
                </thead>
                <tbody>
                  {aviamentos.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="text-center text-muted-foreground py-4">Sem aviamentos cadastrados</td>
                    </tr>
                  ) : (
                    aviamentos.map((a, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="py-1.5 px-3">{a.descricao || "—"}</td>
                        <td className="py-1.5 px-3 text-center">{a.unidade || "—"}</td>
                        <td className="py-1.5 px-3 text-center font-mono">{a.quantidade || 0}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </CardContent>
          </Card>

        </div>
      </div>

      {/* Tecido da Piloto */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-6 flex-wrap">
            <h3 className="text-sm font-bold whitespace-nowrap">TECIDO DA PILOTO</h3>
            <div className="flex gap-4 flex-1 min-w-[280px]">
              <div className="flex-1">
                <Field
                  label="Consumo (Metros)"
                  value={
                    pedido.consumo_tecido
                      ? Number(pedido.consumo_tecido).toFixed(2)
                      : modelo?.consumo_metros
                      ? Number(modelo.consumo_metros).toFixed(2)
                      : null
                  }
                />
              </div>
              <div className="flex-1">
                <Field
                  label="Consumo (Gramas)"
                  value={modelo?.consumo_gramas ? Number(modelo.consumo_gramas).toFixed(2) : null}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Entretela / Forro */}
      {(modelo?.entretela || modelo?.forro_tecido2) && (
        <Card>
          <CardContent className="p-4 space-y-3">
            {modelo?.entretela && (
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm font-bold min-w-[160px]">Entretela</span>
                <div className="flex-1 min-w-[200px]">
                  <Field label="Descrição" value={modelo.entretela_descricao} />
                </div>
                <div className="w-28">
                  <Field label="Quantidade" value={modelo.entretela_quantidade} />
                </div>
                <div className="w-32">
                  <Field
                    label="Consumo p/ peça"
                    value={modelo.entretela_consumo_peca ? Number(modelo.entretela_consumo_peca).toFixed(2) : null}
                  />
                </div>
              </div>
            )}
            {modelo?.entretela && modelo?.forro_tecido2 && <Separator />}
            {modelo?.forro_tecido2 && (
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm font-bold min-w-[160px]">Forro / Tecido 2</span>
                <div className="flex-1 min-w-[200px]">
                  <Field label="Descrição" value={modelo.forro_tecido2_descricao} />
                </div>
                <div className="w-28">
                  <Field label="Quantidade" value={modelo.forro_tecido2_quantidade} />
                </div>
                <div className="w-32">
                  <Field
                    label="Consumo p/ peça"
                    value={modelo.forro_tecido2_consumo_peca ? Number(modelo.forro_tecido2_consumo_peca).toFixed(2) : null}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Fotos do Cliente — visíveis apenas na impressão */}
      {(modelo?.foto_cliente_1_url || modelo?.foto_cliente_2_url) && (
        <Card className="hidden print:block">
          <div className="bg-[hsl(199,89%,30%)] text-[hsl(0,0%,100%)] px-4 py-1.5 rounded-t-lg">
            <h3 className="text-sm font-bold tracking-wide text-center">FOTOS DO CLIENTE</h3>
          </div>
          <CardContent className="p-3">
            <div className="grid grid-cols-2 gap-3">
              {modelo?.foto_cliente_1_url && (
                <StorageImage src={modelo.foto_cliente_1_url} alt="Foto cliente 1" className="w-full max-h-[380px] object-contain border rounded" />
              )}
              {modelo?.foto_cliente_2_url && (
                <StorageImage src={modelo.foto_cliente_2_url} alt="Foto cliente 2" className="w-full max-h-[380px] object-contain border rounded" />
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Gradação de Aviamentos — 1 linha por item; PP/G1/G2/G3 derivados de P + aumento */}
      {(() => {
        const SIZES = ["PP", "P", "M", "G", "GG", "G1", "G2", "G3"] as const;
        const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
        const linhas = gradacao
          .map((g: any) => {
            const descricao = (g.tamanho || "").trim();
            const obs: string = g.observacao || "";
            const m = obs.match(/Aumento:\s*([0-9.,]+)/i);
            const aumento = m ? parseFloat(m[1].replace(",", ".")) : NaN;
            const p = g.medida_a != null ? Number(g.medida_a) : 0;
            const mv = g.medida_b != null ? Number(g.medida_b) : 0;
            const gv = g.medida_c != null ? Number(g.medida_c) : 0;
            const ggv = g.medida_d != null ? Number(g.medida_d) : 0;
            const vals: Record<string, number | null> = {
              PP: null, P: p || null, M: mv || null, G: gv || null, GG: ggv || null,
              G1: null, G2: null, G3: null,
            };
            if (!isNaN(aumento) && p) {
              vals.PP = p - aumento;
              vals.M = p + aumento;
              vals.G = p + 2 * aumento;
              vals.GG = p + 3 * aumento;
              vals.G1 = p + 4 * aumento;
              vals.G2 = p + 5 * aumento;
              vals.G3 = p + 6 * aumento;
            }
            return { descricao, aumento, vals };
          })
          .filter((l) => l.descricao || Object.values(l.vals).some((v) => v && Number(v) !== 0));

        return (
          <Card>
            <div className="bg-[hsl(199,89%,30%)] text-[hsl(0,0%,100%)] px-4 py-1.5 rounded-t-lg">
              <h3 className="text-sm font-bold tracking-wide text-center">GRADAÇÃO DE AVIAMENTOS</h3>
            </div>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left py-2 px-2 font-semibold">DESCRIÇÃO</th>
                    <th className="text-center py-2 px-1 font-semibold w-20">AUMENTO</th>
                    {SIZES.map((s) => (
                      <th key={s} className="text-center py-2 px-1 font-semibold w-14">{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {linhas.length === 0 ? (
                    <tr>
                      <td colSpan={SIZES.length + 2} className="text-center text-muted-foreground py-4">
                        Sem gradação
                      </td>
                    </tr>
                  ) : (
                    linhas.map((l, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="py-1 px-2 font-medium">{l.descricao || "—"}</td>
                        <td className="py-1 px-1 text-center font-mono">
                          {!isNaN(l.aumento) ? `${fmt(l.aumento)} cm` : "—"}
                        </td>
                        {SIZES.map((s) => {
                          const v = l.vals[s];
                          return (
                            <td key={s} className="py-1 px-1 text-center font-mono">
                              {v != null && Number(v) !== 0 ? fmt(Number(v)) : "—"}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </CardContent>
          </Card>
        );
      })()}

      {/* Observações */}
      {pedido.observacoes && (
        <Card>
          <div className="bg-[hsl(199,89%,30%)] text-[hsl(0,0%,100%)] px-4 py-1.5 rounded-t-lg">
            <h3 className="text-sm font-bold tracking-wide text-center">OBSERVAÇÕES</h3>
          </div>
          <CardContent className="p-4">
            <p className="text-sm whitespace-pre-wrap">{pedido.observacoes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
