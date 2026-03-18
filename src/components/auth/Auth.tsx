import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return { session, loading, signOut };
}

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (forgotPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast({ title: "Email enviado", description: "Verifica a tua caixa de entrada para repor a password." });
        setForgotPassword(false);
      } else if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast({ title: "Conta criada", description: "Verifica o teu email para confirmar a conta." });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err: any) {
      toast({ title: "Erro", description: err.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-4">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-xl font-semibold text-foreground">
            {forgotPassword ? "Repor password" : "Backoffice"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {forgotPassword
              ? "Insere o teu email para receber um link de reposição."
              : isSignUp
                ? "Cria uma conta para aceder ao backoffice."
                : "Inicia sessão para aceder ao backoffice."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {!forgotPassword && (
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          )}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting
              ? "A processar..."
              : forgotPassword
                ? "Enviar link"
                : isSignUp
                  ? "Criar conta"
                  : "Entrar"}
          </Button>
        </form>

        <div className="mt-4 text-center space-y-2">
          {!forgotPassword && (
            <button
              type="button"
              onClick={() => setForgotPassword(true)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Esqueci a password
            </button>
          )}
          <div>
            <button
              type="button"
              onClick={() => { setIsSignUp(!isSignUp); setForgotPassword(false); }}
              className="text-xs text-primary hover:text-primary/80 transition-colors"
            >
              {isSignUp ? "Já tenho conta — Entrar" : "Criar nova conta"}
            </button>
          </div>
          {forgotPassword && (
            <button
              type="button"
              onClick={() => setForgotPassword(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Voltar ao login
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
