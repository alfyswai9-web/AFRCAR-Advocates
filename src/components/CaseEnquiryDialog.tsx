import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  full_name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  organisation: z.string().trim().max(150).optional(),
  message: z.string().trim().min(1, "Please describe your matter").max(2000),
});

type Props = { caseSlug: string; caseTitle: string };

const CaseEnquiryDialog = ({ caseSlug, caseTitle }: Props) => {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [password, setPassword] = useState("");
  const [accountBusy, setAccountBusy] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", organisation: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      return setErrors(errs);
    }
    setErrors({});
    setSending(true);
    const d = parsed.data;
    const { error } = await supabase.from("case_enquiries").insert({
      case_slug: caseSlug,
      case_title: caseTitle,
      full_name: d.full_name,
      email: d.email,
      phone: d.phone || null,
      organisation: d.organisation || null,
      message: d.message,
    });
    setSending(false);
    if (error) return toast.error("Sorry, we couldn't send your enquiry. Please try again or call us.");
    setDone(true);
  };

  const createAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return toast.error("Password must be at least 8 characters.");
    setAccountBusy(true);
    const { error } = await supabase.auth.signUp({ email: form.email.trim(), password, options: { emailRedirectTo: `${window.location.origin}/portal` } });
    setAccountBusy(false);
    if (error) return toast.error("Your enquiry is saved, but account setup failed. Please try again or sign in if you already have an account.");
    setPassword("");
    setConfirmationSent(true);
  };

  const field = (k: keyof typeof form, label: string, type = "text", required = false) => (
    <div className="space-y-1.5">
      <Label htmlFor={`ce-${k}`}>{label}{required && " *"}</Label>
      <Input id={`ce-${k}`} type={type} value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} />
      {errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) { setDone(false); setPassword(""); setConfirmationSent(false); } }}>
      <DialogTrigger asChild>
        <Button className="block h-auto w-full text-center bg-gold px-6 py-3 font-sans font-semibold text-primary hover:opacity-90">
          Discuss a similar matter
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {done ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-10 w-10 text-gold" aria-hidden />
            <DialogTitle className="font-serif text-2xl text-primary">Thank you</DialogTitle>
            <DialogDescription>Your enquiry and portal matter have been saved with status “Enquiry received”. One of our advocates will contact you shortly.</DialogDescription>
            {confirmationSent ? <p role="status" className="text-sm text-muted-foreground">Check your email to confirm your account, then sign in to view your matter.</p> : (
              <form onSubmit={createAccount} className="space-y-3 text-left">
                <Label htmlFor="ce-password">Create a portal password</Label>
                <Input id="ce-password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
                <Button type="submit" className="w-full" disabled={accountBusy}>{accountBusy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Create portal account</Button>
              </form>
            )}
            <Button asChild variant="outline" className="w-full"><Link to="/portal?new=1" state={{ enquiryEmail: form.email.trim() }} onClick={() => setOpen(false)}>Continue to client portal</Link></Button>
            <Button asChild variant="outline" className="w-full"><Link to="/portal" state={{ enquiryEmail: form.email.trim() }} onClick={() => setOpen(false)}>Already registered? Sign in</Link></Button>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-primary">Discuss a similar matter</DialogTitle>
              <DialogDescription>Regarding: {caseTitle}</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-4" noValidate>
              {field("full_name", "Full name", "text", true)}
              {field("email", "Email", "email", true)}
              {field("phone", "Phone")}
              {field("organisation", "Company / organisation")}
              <div className="space-y-1.5">
                <Label htmlFor="ce-message">Describe your matter *</Label>
                <Textarea id="ce-message" rows={5} value={form.message} onChange={set("message")} aria-invalid={!!errors.message} />
                {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={sending}>
                {sending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Send enquiry
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CaseEnquiryDialog;
