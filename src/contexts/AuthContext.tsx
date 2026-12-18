import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { loadRoutePermissionsFromDB, subscribeRoutePermissions } from "@/lib/permissions";

type AppRole = Database["public"]["Enums"]["app_role"];

interface AuthContextType {
  user: User | null;
  session: Session | null;
  roles: AppRole[];
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  hasRole: (role: AppRole) => boolean;
  isDev: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [, setPermsVersion] = useState(0);
  const currentUserIdRef = useRef<string | null>(null);

  // Re-render all auth consumers whenever the permissions matrix changes.
  // A matriz é carregada junto com os perfis, somente quando existe uma sessão.
  useEffect(() => {
    const unsub = subscribeRoutePermissions(() => setPermsVersion((v) => v + 1));
    return () => { unsub(); };
  }, []);

  const fetchRoles = useCallback(async (userId: string): Promise<AppRole[]> => {
    const { data, error } = await supabase.rpc("get_user_roles", { _user_id: userId });
    if (!error && data) {
      const r = data as AppRole[];
      setRoles(r);
      // Aguarda o carregamento das permissões do DB para evitar "Acesso negado" durante o race
      await loadRoutePermissionsFromDB();
      return r;
    }
    // JWT expirado / sessão inválida → desloga para forçar novo login
    const msg = (error?.message || "").toLowerCase();
    if (msg.includes("jwt") || msg.includes("expired") || error?.code === "PGRST301") {
      await supabase.auth.signOut();
      setRoles([]);
      if (typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
        window.location.replace("/login");
      }
      return [];
    }
    setRoles([]);
    return [];
  }, []);

  useEffect(() => {
    let mounted = true;

    // INITIAL_SESSION já restaura a sessão salva. Não chamamos getSession em
    // paralelo: a duplicidade disputava a mesma sessão e derrubava consultas.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        const newUserId = session?.user?.id ?? null;
        const sameUser = newUserId !== null && newUserId === currentUserIdRef.current;
        currentUserIdRef.current = newUserId;
        setSession(session);
        // Mantém o mesmo objeto de usuário em renovações de sessão para não
        // disparar recarregamentos nas telas que dependem dele.
        setUser((prev) => (sameUser && prev ? prev : session?.user ?? null));
        if (session?.user) {
          // Renovação de sessão / volta para a aba (mesmo usuário): atualiza os
          // perfis em segundo plano, SEM mostrar o carregamento. Mostrar o
          // carregamento desmontava a tela e apagava o que estava sendo digitado.
          if (!sameUser) setLoading(true);
          // Defer para não executar consultas dentro do aviso de autenticação.
          setTimeout(async () => {
            if (!mounted) return;
            await fetchRoles(session.user.id);
            if (mounted) setLoading(false);
          }, 0);
        } else {
          setRoles([]);
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchRoles]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error as Error | null };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName }, emailRedirectTo: window.location.origin },
    });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setRoles([]);
  };

  const hasRole = useCallback((role: AppRole) => roles.includes(role), [roles]);
  const isDev = roles.includes("dev");

  return (
    <AuthContext.Provider value={{ user, session, roles, loading, signIn, signUp, signOut, hasRole, isDev }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}
