import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { Save, KeyRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const sendPortalReset = async (email: string) => supabase.auth.resetPasswordForEmail(email, {
  redirectTo: `${window.location.origin}/portal?reset=1`,
});

const PortalAccountSettings = ({ session }: { session: Session }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    supabase.from("profiles").select("full_name,phone").eq("id", session.user.id).maybeSingle().then(({ data, error }) => {
      setFailed(Boolean(error));
      setName(data?.full_name ?? ""); setPhone(data?.phone ?? ""); setLoading(false);
    });
  }, [session.user.id]);
  const save = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true);
    const { error } = await supabase.from("profiles").upsert({ id: session.user.id, full_name: name.trim(), phone: phone.trim() });
    setBusy(false);
    if (error) return toast.error("Could not save your contact details. Please try again.");
    toast.success("Contact details saved.");
  };
  const reset = async () => {
    if (!session.user.email) return;
    setBusy(true); const { error } = await sendPortalReset(session.user.email); setBusy(false);
    if (error) return toast.error("Could not send the reset email. Please try again later.");
    toast.success("Check your email for a password reset link.");
  };
  return <section className="max-w-xl space-y-6">
    <h2 className="font-serif text-2xl font-bold text-primary">Account settings</h2>
    {failed && <p role="alert" className="text-destructive">Could not load your contact details. Refresh to try again.</p>}
    <form onSubmit={save} className="space-y-4">
      <div className="space-y-2"><Label htmlFor="account-email">Sign-in email</Label><Input id="account-email" value={session.user.email ?? ""} readOnly /></div>
      <div className="space-y-2"><Label htmlFor="account-name">Full name</Label><Input id="account-name" required maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div className="space-y-2"><Label htmlFor="account-phone">Phone number</Label><Input id="account-phone" type="tel" maxLength={30} autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      <Button disabled={loading || failed || busy} type="submit"><Save />Save contact details</Button>
    </form>
    <div className="border-t border-border pt-6"><Button variant="outline" disabled={busy} onClick={reset}><KeyRound />Send password reset email</Button></div>
  </section>;
};

export const PortalPasswordReset = ({ onDone }: { onDone: () => void }) => {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirmation) return toast.error("Passwords do not match.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password }); setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Password updated."); onDone();
  };
  return <form onSubmit={save} className="mx-auto max-w-md space-y-4">
    <h2 className="font-serif text-2xl font-bold text-primary">Choose a new password</h2>
    <div className="space-y-2"><Label htmlFor="reset-password">New password</Label><Input id="reset-password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
    <div className="space-y-2"><Label htmlFor="reset-confirm">Confirm password</Label><Input id="reset-confirm" type="password" autoComplete="new-password" minLength={8} required value={confirmation} onChange={(e) => setConfirmation(e.target.value)} /></div>
    <Button disabled={busy} type="submit">Update password</Button>
  </form>;
};

export default PortalAccountSettings;