import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export type AppRole = "admin" | "gestor" | "formador" | "participante";

interface AuthContextType {
  session: Session | null;
  loading: boolean;
  role: AppRole | null;
  roles: AppRole[];
  isAdmin: boolean;
  isGestor: boolean;
  isFormador: boolean;
  isParticipante: boolean;
  hasRole: (r: AppRole) => boolean;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  loading: true,
  role: null,
  roles: [],
  isAdmin: false,
  isGestor: false,
  isFormador: false,
  isParticipante: false,
  hasRole: () => false,
  editMode: false,
  setEditMode: () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [editMode, setEditMode] = useState(false);

  const fetchRole = useCallback(async (userId: string) => {
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId);
    const list = (data ?? []).map((r) => r.role as AppRole);
    setRoles(list.length ? list : ["participante"]);
  }, []);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, sess) => {
        setSession(sess);
        if (sess?.user) {
          // defer to avoid deadlock with Supabase auth
          setTimeout(() => fetchRole(sess.user.id), 0);
        } else {
          setRole(null);
          setEditMode(false);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session: sess } }) => {
      setSession(sess);
      if (sess?.user) {
        fetchRole(sess.user.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchRole]);

  const signOut = async () => {
    setEditMode(false);
    await supabase.auth.signOut();
  };

  const isAdmin = role === "admin";
  const isGestor = role === "gestor";
  const isFormador = role === "formador";
  const isParticipante = role === "participante";

  const hasRole = (r: AppRole) => role === r;

  return (
    <AuthContext.Provider
      value={{
        session, loading, role, isAdmin, isGestor, isFormador, isParticipante,
        hasRole, editMode, setEditMode, signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
