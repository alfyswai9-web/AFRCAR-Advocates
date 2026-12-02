import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { Loader2, LogOut, RefreshCw, BriefcaseBusiness, FileText, Clock, Bell } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MatterDocuments from "@/components/MatterDocuments";
import AdminPortalTab from "@/components/AdminPortalTab";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { statusLabel, statusStep } from "@/data/matterStatus";
import MatterWorkspace from "@/components/MatterWorkspace";
import PortalAccountSettings, { PortalPasswordReset, sendPortalReset } from "@/components/PortalAccountSettings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { portalOverview, portalDate } from "@/data/portalOverview";

type Matter = Tables<"client_matters">;
const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { timeZone: "Africa/Dar_es_Salaam", dateStyle: "medium", timeStyle: "short" });

const AuthCard = () => {
  const [params] = useSearchParams();
  const location = useLocation();
  const enquiryEmail = typeof location.state?.enquiryEmail === "string" ? location.state.enquiryEmail : "";
  const [mode, setMode] = useState<"signin" | "signup">(params.get("new") ? "signup" : "signin");
  const [email, setEmail] = useState(enquiryEmail);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const resetPassword = async () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return toast.error("Enter your email address first.");
    setBusy(true);
    const { error } = await sendPortalReset(email.trim()); setBusy(false);
    if (error) return toast.error("Could not send a reset link. Please try again later.");
    setResetSent(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return toast.error("Password must be at least 8 characters.");
    setBusy(true);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: `${window.location.origin}/portal` } });
      setBusy(false);
      if (error) return toast.error(error.message);
      setSent(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      setBusy(false);
      if (error) toast.error("Incorrect email or password, or your email isn't confirmed yet.");
    }
  };

  if (sent)
    return (
      <div className="mx-auto max-w-md rounded-lg border border-border bg-card p-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-primary">Check your email</h2>
        <p className="mt-3 font-sans text-sm text-muted-foreground">We sent a confirmation link to {email}. Open it to enter your client portal.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 rounded-lg border border-border bg-card p-8">
      <h2 className="font-serif text-2xl font-bold text-primary">{mode === "signup" ? "Create your portal account" : "Sign in to your portal"}</h2>
      <p className="font-sans text-sm text-muted-foreground">Use the same email address you gave us in your enquiry.</p>
      <div className="space-y-1.5"><Label htmlFor="p-email">Email</Label><Input id="p-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className="space-y-1.5"><Label htmlFor="p-pass">Password</Label><Input id="p-pass" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <Button type="submit" className="w-full" disabled={busy}>{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{mode === "signup" ? "Create account" : "Sign in"}</Button>
      {mode === "signin" && <Button variant="link" type="button" disabled={busy} onClick={resetPassword}>Forgot password?</Button>}
      {resetSent && <p role="status" className="font-sans text-sm text-muted-foreground">If an account exists for this email, you will receive a password reset link.</p>}
      <Button variant="ghost" type="button" className="w-full font-sans text-sm" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
        {mode === "signup" ? "Already have an account? Sign in" : "New client? Create an account"}
      </Button>
    </form>
  );
};

const Steps = ({ status }: { status: string }) => {
  const step = statusStep(status);
  const labels = ["Received", "Under review", "In progress", "Closed"];
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label={`Status: ${statusLabel(status)}`}>
      {labels.map((l, i) => (
        <li key={l} className="space-y-1.5">
          <div className={`h-1.5 rounded-full ${i < step ? "bg-gold" : "bg-muted"}`} />
          <span className={`block font-sans text-xs ${i < step ? "text-primary font-semibold" : "text-muted-foreground"}`}>{l}</span>
        </li>
      ))}
    </ol>
  );
};

const Portal = ({ session }: { session: Session }) => {
  const [matters, setMatters] = useState<Matter[] | null>(null);
  const [updates, setUpdates] = useState<Tables<"matter_updates">[]>([]);
  const [docs, setDocs] = useState<Tables<"matter_documents">[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState<Tables<"matter_events">[]>([]);
  const [params] = useSearchParams();
  const focusId = params.get("matter");

  const load = useCallback(async () => {
    setRefreshing(true);
    const [m, u, d, e] = await Promise.all([
      supabase.from("client_matters").select("*").order("created_at", { ascending: false }),
      supabase.from("matter_updates").select("*").order("created_at", { ascending: false }),
      supabase.from("matter_documents").select("*").order("created_at", { ascending: false }),
      supabase.from("matter_events").select("*").gte("starts_at", new Date().toISOString()).order("starts_at"),
    ]);
    setRefreshing(false);
    if (m.error || u.error || d.error || e.error) { setLoadError(true); return; }
    setLoadError(false);
    setMatters(m.data ?? []);
    setUpdates(u.data ?? []);
    setDocs(d.data ?? []);
    setEvents(e.data ?? []);
  }, []);
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 30000);
    const refresh = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", refresh);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", refresh); };
  }, [load]);

  const overview = portalOverview(matters ?? [], docs, updates);
  const summary = [
    { label: "Active matters", value: overview.active, icon: BriefcaseBusiness },
    { label: "Waiting for your input", value: overview.awaiting, icon: Clock },
    { label: "Documents", value: overview.documents, icon: FileText },
    { label: "Timeline updates", value: overview.updates, icon: Bell },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-sans text-sm text-muted-foreground">Signed in as {session.user.email}</p>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Refresh matters" title="Refresh matters" disabled={refreshing} onClick={load}><RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} /></Button>
          <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}><LogOut className="mr-1 h-4 w-4" /> Sign out</Button>
        </div>
      </div>
      {loadError && <p role="alert" className="text-destructive">We couldn’t load your matters. Please refresh or sign in again.</p>}
      {matters === null && !loadError && <Loader2 className="mx-auto h-6 w-6 animate-spin text-gold" />}
      {matters && <>
        <section aria-label="Case overview" className="grid grid-cols-2 gap-4 border-y border-border py-6 md:grid-cols-4">
          {summary.map(({ label, value, icon: Icon }) => <div key={label} className="min-w-0"><Icon className="mb-2 h-5 w-5 text-gold" /><p className="font-serif text-3xl font-bold text-primary">{value}</p><p className="font-sans text-sm text-muted-foreground">{label}</p></div>)}
        </section>
        <div className="grid gap-8 md:grid-cols-2">
          <section><h2 className="mb-3 font-serif text-xl font-semibold text-primary">Recent activity</h2><ul className="space-y-3">{updates.slice(0, 3).map((u) => <li key={u.id} className="border-l-2 border-gold pl-3"><Link className="font-sans text-sm font-semibold text-primary underline" to={`/portal?matter=${u.matter_id}`}>{matters.find((m) => m.id === u.matter_id)?.title ?? "View matter"}</Link><p className="line-clamp-2 break-words font-sans text-sm">{u.message}</p><p className="font-sans text-xs text-muted-foreground">{fmt(u.created_at)} EAT</p></li>)}</ul>{updates.length === 0 && <p className="font-sans text-sm text-muted-foreground">No recent activity.</p>}</section>
          <section><h2 className="mb-3 font-serif text-xl font-semibold text-primary">Upcoming dates</h2><ul className="space-y-3">{events.slice(0, 3).map((e) => <li key={e.id} className="border-l-2 border-border pl-3"><Link className="break-words font-sans text-sm font-semibold text-primary underline" to={`/portal?matter=${e.matter_id}`}>{e.title}</Link><p className="font-sans text-sm text-muted-foreground">{portalDate(e.starts_at)} EAT</p></li>)}</ul>{events.length === 0 && <p className="font-sans text-sm text-muted-foreground">No upcoming appointments or deadlines.</p>}</section>
        </div>
        <div className="max-w-lg space-y-2"><Label htmlFor="matter-search">Find a matter</Label><Input id="matter-search" type="search" placeholder="Title, reference or practice area" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      </>}
      {matters?.length === 0 && (
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-primary">No matters yet</h2>
          <p className="mt-2 font-sans text-sm text-muted-foreground">Matters appear after you submit an enquiry using this email address.</p>
          <Button asChild variant="outline" className="mt-4"><Link to="/">Return to AFRCAR Advocates</Link></Button>
        </div>
      )}
      {focusId && matters && (
        <p className="font-sans text-sm">
          {matters.some((m) => m.id === focusId) ? "Showing one matter." : "This matter isn’t available to your account."}{" "}
          <Link className="underline text-gold" to="/portal">Show all matters</Link>
        </p>
      )}
      {matters && matters.length > 0 && !matters.some((m) => (!focusId || m.id === focusId) && `${m.title} ${m.reference} ${m.practice_area ?? ""}`.toLowerCase().includes(search.toLowerCase())) && <p role="status" className="font-sans text-sm text-muted-foreground">No matching matters.</p>}
      {matters?.filter((m) => (!focusId || m.id === focusId) && `${m.title} ${m.reference ?? ""} ${m.practice_area ?? ""}`.toLowerCase().includes(search.toLowerCase())).map((m) => (
        <article key={m.id} className="space-y-6 rounded-lg border border-border bg-card p-6 md:p-8">
          <header>
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-gold">{m.reference}{m.practice_area ? ` · ${m.practice_area}` : ""}</p>
            <h2 className="mt-1 break-words font-serif text-2xl font-bold text-primary">{m.title}</h2>
            <p className="mt-1 font-sans text-sm text-foreground">Current status: <strong>{statusLabel(m.status)}</strong></p>
          </header>
          <Steps status={m.status} />
          <div className="grid gap-8 md:grid-cols-2">
            <section>
              <h3 className="mb-3 font-serif text-lg font-semibold text-primary">Timeline</h3>
              {updates.filter((u) => u.matter_id === m.id).length === 0 && <p className="font-sans text-sm text-muted-foreground">No updates yet.</p>}
              <ul className="space-y-4 border-l border-gold/40 pl-4">
                {updates.filter((u) => u.matter_id === m.id).map((u) => (
                  <li key={u.id}>
                    <p className="font-sans text-xs text-muted-foreground">{fmt(u.created_at)} EAT</p>
                    <p className="mt-1 whitespace-pre-wrap font-sans text-sm text-foreground">{u.message}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="mb-3 font-serif text-lg font-semibold text-primary">Documents</h3>
              <MatterDocuments matterId={m.id} docs={docs.filter((d) => d.matter_id === m.id)} onChange={load} />
            </section>
          </div>
          <MatterWorkspace matterId={m.id} />
        </article>
      ))}
    </div>
  );
};

const AdminPortal = ({ session }: { session: Session }) => {
  const [params] = useSearchParams();
  const focusId = params.get("matter");
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-gold">Firm admin</p>
          <h2 className="font-serif text-2xl font-bold text-primary">Manage client matters</h2>
          <p className="font-sans text-sm text-muted-foreground">Change a matter's status or post an update — clients see it on their timeline. Signed in as {session.user.email}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}><LogOut className="mr-1 h-4 w-4" /> Sign out</Button>
      </div>
      {focusId && <p className="font-sans text-sm">Showing one matter. <Link className="underline text-gold" to="/portal">Show all matters</Link></p>}
      <AdminPortalTab focusId={focusId} />
    </div>
  );
};

const SignedIn = ({ session }: { session: Session }) => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" }).then(({ data }) => setIsAdmin(data === true));
  }, [session.user.id]);
  if (isAdmin === null) return <Loader2 className="mx-auto h-6 w-6 animate-spin text-gold" />;
  return <Tabs defaultValue="matters" className="space-y-6">
    <TabsList><TabsTrigger value="matters">{isAdmin ? "Manage matters" : "My matters"}</TabsTrigger><TabsTrigger value="account">Account settings</TabsTrigger></TabsList>
    <TabsContent value="matters">{isAdmin ? <AdminPortal session={session} /> : <Portal session={session} />}</TabsContent>
    <TabsContent value="account"><PortalAccountSettings session={session} /></TabsContent>
  </Tabs>;
};

const ClientPortal = () => {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [params, setParams] = useSearchParams();
  const [recovering, setRecovering] = useState(params.get("reset") === "1");
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => { setSession(s); if (event === "PASSWORD_RECOVERY") setRecovering(true); });
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Client Portal | AFRCAR Advocates</title>
        <meta name="description" content="Secure client portal for AFRCAR Advocates clients to track case status, share documents and read updates." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <Navbar />
      <header className="bg-primary pt-32 pb-14">
        <div className="container">
          <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">Client Portal</h1>
          <p className="mt-3 max-w-2xl font-sans text-primary-foreground/85">Track your matter, share documents securely and read updates from your advocates.</p>
        </div>
      </header>
      <main className="container py-12">
        {session === undefined ? <Loader2 className="mx-auto h-6 w-6 animate-spin text-gold" /> : session ? recovering ? <PortalPasswordReset onDone={() => { setRecovering(false); const next = new URLSearchParams(params); next.delete("reset"); setParams(next, { replace: true }); }} /> : <SignedIn session={session} /> : <AuthCard />}
      </main>
      <Footer />
    </div>
  );
};

export default ClientPortal;
