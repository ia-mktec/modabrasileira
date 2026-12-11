CREATE OR REPLACE FUNCTION public.baixar_tecido_ordem_corte(p_ordem_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE v_numero text; v_status text;
BEGIN
  SELECT numero, status INTO v_numero, v_status FROM public.ordens_corte WHERE id = p_ordem_id;
  IF v_numero IS NULL OR COALESCE(v_status,'') <> 'concluido' THEN RETURN; END IF;
  UPDATE public.tecido_entradas e SET status = 'Alocado'
  WHERE COALESCE(e.status,'') NOT ILIKE 'aloc%'
    AND (trim(e.ordem_corte1) = trim(v_numero) OR trim(e.ordem_corte2) = trim(v_numero))
    AND EXISTS (SELECT 1 FROM public.grade_corte g WHERE g.ordem_corte_id = p_ordem_id
                AND lower(trim(g.cor)) = lower(trim(COALESCE(e.cor,''))));
END $$;
REVOKE EXECUTE ON FUNCTION public.baixar_tecido_ordem_corte(uuid) FROM PUBLIC, anon;

CREATE OR REPLACE FUNCTION public.tg_ordem_corte_baixa()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF TG_TABLE_NAME = 'grade_corte' THEN
    PERFORM public.baixar_tecido_ordem_corte(NEW.ordem_corte_id);
  ELSE
    PERFORM public.baixar_tecido_ordem_corte(NEW.id);
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_ordem_corte_baixa ON public.ordens_corte;
CREATE TRIGGER trg_ordem_corte_baixa AFTER INSERT OR UPDATE ON public.ordens_corte
FOR EACH ROW EXECUTE FUNCTION public.tg_ordem_corte_baixa();
DROP TRIGGER IF EXISTS trg_grade_corte_baixa ON public.grade_corte;
CREATE TRIGGER trg_grade_corte_baixa AFTER INSERT ON public.grade_corte
FOR EACH ROW EXECUTE FUNCTION public.tg_ordem_corte_baixa();

SELECT public.baixar_tecido_ordem_corte(id) FROM public.ordens_corte WHERE status = 'concluido';