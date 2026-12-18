import { describe, it, expect, vi, beforeEach } from "vitest";
import { act, render, screen, fireEvent, waitFor, renderHook } from "@testing-library/react";
import { useState } from "react";

let authCb: (event: string, session: any) => void = () => {};
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: (cb: any) => {
        authCb = cb;
        return { data: { subscription: { unsubscribe: () => {} } } };
      },
      signOut: vi.fn(),
    },
    rpc: vi.fn(async () => ({ data: ["corte"], error: null })),
  },
}));
vi.mock("@/lib/permissions", () => ({
  loadRoutePermissionsFromDB: vi.fn(async () => {}),
  subscribeRoutePermissions: () => () => {},
}));

import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { useFormDraft } from "@/hooks/useFormDraft";

function Form() {
  const { loading } = useAuth();
  if (loading) return <div>carregando</div>;
  return <Inner />;
}
function Inner() {
  const [v, setV] = useState("");
  return <input aria-label="campo" value={v} onChange={(e) => setV(e.target.value)} />;
}

const session = { user: { id: "u1" } };

describe("renovação de sessão não apaga o preenchimento", () => {
  beforeEach(() => localStorage.clear());

  it("mantém o que foi digitado quando a sessão é renovada ou a aba volta ao foco", async () => {
    render(<AuthProvider><Form /></AuthProvider>);
    act(() => authCb("INITIAL_SESSION", session));
    const input = await screen.findByLabelText("campo");
    fireEvent.change(input, { target: { value: "261500" } });

    act(() => authCb("TOKEN_REFRESHED", { user: { id: "u1" } }));
    act(() => authCb("SIGNED_IN", { user: { id: "u1" } }));
    expect(screen.queryByText("carregando")).toBeNull();
    await waitFor(() => expect((screen.getByLabelText("campo") as HTMLInputElement).value).toBe("261500"));
  });

  it("guarda o rascunho, recupera ao reabrir a tela e apaga depois de salvar", async () => {
    const wrapper = ({ children }: any) => <AuthProvider>{children}</AuthProvider>;
    const useScreen = () => {
      const [numero, setNumero] = useState("");
      const draft = useFormDraft({
        screen: "teste",
        value: { numero },
        isEmpty: (d) => !d.numero,
        restore: (d) => setNumero(d.numero),
      });
      return { numero, setNumero, ...draft };
    };

    const first = renderHook(useScreen, { wrapper });
    act(() => authCb("INITIAL_SESSION", session));
    await waitFor(() => expect(first.result.current.peekDraft()).toBeNull());
    act(() => first.result.current.setNumero("261500"));
    await waitFor(() => expect(first.result.current.peekDraft()).toEqual({ numero: "261500" }));
    first.unmount();

    // Tela reaberta (recarregada): o preenchimento volta sozinho.
    const second = renderHook(useScreen, { wrapper });
    act(() => authCb("INITIAL_SESSION", session));
    await waitFor(() => expect(second.result.current.numero).toBe("261500"));
    expect(second.result.current.peekDraft()).toEqual({ numero: "261500" });

    // Depois de salvar não sobra rascunho.
    act(() => second.result.current.markClean());
    expect(second.result.current.peekDraft()).toBeNull();
  });
});
