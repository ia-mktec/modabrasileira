DO $$
DECLARE r record; q text; c text; pat text := '((has_any_role|can_edit_any_route|can_access_any_route|has_role)\(auth\.uid\(\)[^()]*\))';
BEGIN
  FOR r IN SELECT tablename, policyname, qual, with_check FROM pg_policies WHERE schemaname='public' LOOP
    q := CASE WHEN r.qual IS NOT NULL AND r.qual !~ 'SELECT (public\.)?(has_any_role|can_edit_any_route|can_access_any_route|has_role)' THEN regexp_replace(r.qual, pat, '(SELECT \1)', 'g') END;
    c := CASE WHEN r.with_check IS NOT NULL AND r.with_check !~ 'SELECT (public\.)?(has_any_role|can_edit_any_route|can_access_any_route|has_role)' THEN regexp_replace(r.with_check, pat, '(SELECT \1)', 'g') END;
    IF q IS NOT NULL AND q <> r.qual THEN
      EXECUTE format('ALTER POLICY %I ON public.%I USING (%s)', r.policyname, r.tablename, q);
    END IF;
    IF c IS NOT NULL AND c <> r.with_check THEN
      EXECUTE format('ALTER POLICY %I ON public.%I WITH CHECK (%s)', r.policyname, r.tablename, c);
    END IF;
  END LOOP;
END $$;

CREATE INDEX IF NOT EXISTS idx_grade_corte_ordem_corte_id ON public.grade_corte (ordem_corte_id);
CREATE INDEX IF NOT EXISTS idx_aviamentos_ordem_ordem_corte_id ON public.aviamentos_ordem (ordem_corte_id);
CREATE INDEX IF NOT EXISTS idx_expedicao_created_id ON public.expedicao (created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_ordens_corte_data_numero ON public.ordens_corte (data_corte DESC NULLS LAST, numero DESC);
CREATE INDEX IF NOT EXISTS idx_recebimento_expedicao_id ON public.recebimento (expedicao_id);
CREATE INDEX IF NOT EXISTS idx_recebimento_ordem_corte_id ON public.recebimento (ordem_corte_id);
CREATE INDEX IF NOT EXISTS idx_entrega_cliente_ordem_corte_id ON public.entrega_cliente (ordem_corte_id);
CREATE INDEX IF NOT EXISTS idx_tecido_entradas_oc1 ON public.tecido_entradas (ordem_corte1);
CREATE INDEX IF NOT EXISTS idx_tecido_entradas_oc2 ON public.tecido_entradas (ordem_corte2);
CREATE INDEX IF NOT EXISTS idx_estoque_mov_tecido_id ON public.estoque_movimentacoes (tecido_id);
CREATE INDEX IF NOT EXISTS idx_modelo_aviamentos_modelo_id ON public.modelo_aviamentos (modelo_id);
CREATE INDEX IF NOT EXISTS idx_modelo_gradacao_modelo_id ON public.modelo_gradacao (modelo_id);
CREATE INDEX IF NOT EXISTS idx_aviamentos_pedido_numero ON public.aviamentos_pedido (numero_pedido);
CREATE INDEX IF NOT EXISTS idx_pedido_historico_numero ON public.pedido_historico (numero_pedido);