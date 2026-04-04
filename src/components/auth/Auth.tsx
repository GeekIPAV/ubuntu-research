import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { Separator } from "@/components/ui/separator";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const { toast } = useToast();
  const { tx } = useI18n();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (forgotPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast({
          title: tx("Email enviado", "Email sent"),
          description: tx(
            "Verifica a tua caixa de entrada para repor a password.",
            "Check your inbox for the reset link."
          ),
        });
        setForgotPassword(false);
      } else if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        toast({
          title: tx("Conta criada", "Account created"),
          description: tx(
            "Verifica o teu email para confirmar a conta.",
            "Check your email to confirm your account."
          ),
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err: any) {
      toast({ title: tx("Erro", "Error"), description: err.message, variant: "destructive" });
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
            {forgotPassword
              ? tx("Repor password", "Reset password")
              : tx("Academia Ubuntu", "Ubuntu Academy")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1 text-center">
            {forgotPassword
              ? tx("Insere o teu email para receber um link de reposição.", "Enter your email to receive a reset link.")
              : isSignUp
                ? tx("Cria uma conta para aceder à plataforma.", "Create an account to access the platform.")
                : tx("Inicia sessão para continuar.", "Sign in to continue.")}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && !forgotPassword && (
            <Input
              type="text"
              placeholder={tx("Nome completo", "Full name")}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          )}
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
              ? tx("A processar...", "Processing...")
              : forgotPassword
                ? tx("Enviar link", "Send link")
                : isSignUp
                  ? tx("Criar conta", "Create account")
                  : tx("Entrar", "Sign in")}
          </Button>
        </form>

        <div className="mt-4 text-center space-y-2">
          {!forgotPassword && (
            <button
              type="button"
              onClick={() => setForgotPassword(true)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {tx("Esqueci a password", "Forgot password")}
            </button>
          )}
          <div>
            <button
              type="button"
              onClick={() => { setIsSignUp(!isSignUp); setForgotPassword(false); }}
              className="text-xs text-primary hover:text-primary/80 transition-colors"
            >
              {isSignUp
                ? tx("Já tenho conta — Entrar", "Already have an account — Sign in")
                : tx("Criar nova conta", "Create new account")}
            </button>
          </div>
          {forgotPassword && (
            <button
              type="button"
              onClick={() => setForgotPassword(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {tx("Voltar ao login", "Back to login")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
