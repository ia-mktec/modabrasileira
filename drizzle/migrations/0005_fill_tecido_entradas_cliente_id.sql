CREATE OR REPLACE FUNCTION public.tg_tecido_entradas_fill_cliente()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF NEW.cliente_id IS NULL AND NULLIF(trim(COALESCE(NEW.cliente_nome,'')),'') IS NOT NULL THEN
    SELECT id INTO NEW.cliente_id FROM public.clientes
    WHERE lower(trim(razao_social)) = lower(trim(NEW.cliente_nome))
    ORDER BY created_at LIMIT 1;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_tecido_entradas_fill_cliente ON public.tecido_entradas;
CREATE TRIGGER trg_tecido_entradas_fill_cliente BEFORE INSERT OR UPDATE ON public.tecido_entradas
FOR EACH ROW EXECUTE FUNCTION public.tg_tecido_entradas_fill_cliente();
UPDATE public.tecido_entradas e SET cliente_id = c.id
FROM public.clientes c
WHERE e.cliente_id IS NULL AND lower(trim(c.razao_social)) = lower(trim(e.cliente_nome));