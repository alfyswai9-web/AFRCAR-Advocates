import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/hooks/useAdmin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { session, loading } = useAdmin();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate("/admin", { replace: true });
  }, [loading, session, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Account created. You can now sign in.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        navigate("/admin", { replace: true });
      }
    } catch (err: any) {
      toast.error(err?.message ?? "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 px-4">
      <Helmet>
        <title>Admin Sign In | AFRCAR Advocates</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-card border border-border rounded-lg p-8 space-y-6 shadow-sm"
      >
        <div className="text-center space-y-2">
          <div className="mx-auto w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center">
            <Lock className="h-5 w-5 text-gold" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-foreground">
            AFRCAR Admin
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            {mode === "signin"
              ? "Sign in to manage your website content."
              : "Create the firm's admin account."}
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="admin-email">Email</Label>
          <Input
            id="admin-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="admin-password">Password</Label>
          <Input
            id="admin-password"
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={busy}
          className="w-full bg-gold text-accent-foreground hover:brightness-110 font-sans font-semibold"
        >
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {mode === "signin" ? "Sign in" : "Create account"}
        </Button>

        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="w-full text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
        >
          {mode === "signin"
            ? "First time here? Create the admin account"
            : "Already have an account? Sign in"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
