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

        {!forgotPassword && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">{tx("ou", "or")}</span>
              <Separator className="flex-1" />
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={async () => {
                const result = await lovable.auth.signInWithOAuth("google", {
                  redirect_uri: window.location.origin,
                });
                if (result.error) {
                  toast({ title: tx("Erro", "Error"), description: String(result.error), variant: "destructive" });
                }
              }}
            >
              <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={async () => {
                const result = await lovable.auth.signInWithOAuth("apple", {
                  redirect_uri: window.location.origin,
                });
                if (result.error) {
                  toast({ title: tx("Erro", "Error"), description: String(result.error), variant: "destructive" });
                }
              }}
            >
              <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              Apple
            </Button>
          </div>
        )}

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
