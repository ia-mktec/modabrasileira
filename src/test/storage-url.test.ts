import { describe, expect, it } from "vitest";
import { resolveStorageUrl } from "@/lib/storage-url";

describe("resolveStorageUrl", () => {
  it("usa a conexão principal para fotos gravadas com o endereço antigo", () => {
    const cloudOrigin = new URL(import.meta.env.VITE_SUPABASE_URL).origin;
    const legacyUrl = "https://example.supabase.co/storage/v1/object/public/modelos/imagens/foto%201.jpeg?download=1#foto";

    expect(resolveStorageUrl(legacyUrl)).toBe(
      `${cloudOrigin}/storage/v1/object/public/modelos/imagens/foto%201.jpeg?download=1#foto`,
    );
  });

  it("não altera imagens externas que não pertencem ao armazenamento", () => {
    const externalUrl = "https://images.example.com/foto.jpeg";
    expect(resolveStorageUrl(externalUrl)).toBe(externalUrl);
  });

  it("não gera um endereço vazio quando não existe foto", () => {
    expect(resolveStorageUrl(null)).toBeUndefined();
    expect(resolveStorageUrl("")).toBeUndefined();
  });
});
