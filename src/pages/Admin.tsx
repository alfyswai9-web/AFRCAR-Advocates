import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Loader2, LogOut, Plus, RefreshCw, Trash2, Pencil, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useAdmin } from "@/hooks/useAdmin";
import AdminPortalTab from "@/components/AdminPortalTab";
import AdminArticlesTab from "@/components/AdminArticlesTab";
import { practiceAreas as staticAreas } from "@/data/practiceAreas";
import { testimonials as staticTestimonials, categories } from "@/data/testimonials";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Appointment = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  sector: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  status: string;
  created_at: string;
};

type TestimonialRow = {
  id: string;
  slug: string;
  name: string;
  role: string;
  city: string;
  category: string;
  quote: string;
  stars: number;
  full_story: string[];
  status: string;
  created_at: string;
};

type AreaRow = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  key_services: { title: string; desc: string }[];
  experience: string[];
  sort_order: number;
};

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const statusTone = (status: string) =>
  status === "approved" || status === "confirmed"
    ? "bg-emerald-100 text-emerald-900"
    : status === "rejected" || status === "cancelled"
      ? "bg-red-100 text-red-900"
      : "bg-amber-100 text-amber-900";

const Admin = () => {
  const navigate = useNavigate();
  const { session, isAdmin, loading } = useAdmin();
  const [claiming, setClaiming] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [enquiries, setEnquiries] = useState<Tables<"case_enquiries">[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialRow[]>([]);
  const [areas, setAreas] = useState<AreaRow[]>([]);
  const [fetching, setFetching] = useState(false);
  const [editArea, setEditArea] = useState<Partial<AreaRow> | null>(null);
  const [editTestimonial, setEditTestimonial] = useState<TestimonialRow | null>(null);
  const [importing, setImporting] = useState(false);
  const [portalReloadKey, setPortalReloadKey] = useState(0);
  const [matterByEnquiry, setMatterByEnquiry] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!loading && !session) navigate("/admin/login", { replace: true });
  }, [loading, session, navigate]);

  const loadAll = useCallback(async () => {
    setFetching(true);
    const [a, t, p, e] = await Promise.all([
      supabase.from("appointment_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
      supabase.from("practice_areas").select("*").order("sort_order", { ascending: true }),
      supabase.from("case_enquiries").select("*").order("created_at", { ascending: false }),
    ]);
    const m = await supabase.from("client_matters").select("id, enquiry_id");
    if (m.data) setMatterByEnquiry(Object.fromEntries(m.data.filter((r) => r.enquiry_id).map((r) => [r.enquiry_id as string, r.id])));
    if (a.data) setAppointments(a.data as Appointment[]);
    if (t.data) setTestimonials(t.data as TestimonialRow[]);
    if (p.data) setAreas(p.data as unknown as AreaRow[]);
    if (e.data) setEnquiries(e.data);
    setPortalReloadKey((key) => key + 1);
    setFetching(false);
  }, []);

  useEffect(() => {
    if (isAdmin) loadAll();
  }, [isAdmin, loadAll]);

  const claimAdmin = async () => {
    setClaiming(true);
    const { data, error } = await supabase.rpc("claim_admin");
    setClaiming(false);
    if (error) return toast.error(error.message);
    if (data) {
      toast.success("You now have admin access.");
      window.location.reload();
    } else {
      toast.error("An admin already exists. Ask them to give you access.");
    }
  };

  const importContent = async () => {
    setImporting(true);
    const areaRows = staticAreas.map((a, i) => ({
      slug: a.slug,
      title: a.title,
      tagline: a.tagline,
      overview: a.overview,
      key_services: a.keyServices,
      experience: a.experience,
      sort_order: i,
    }));
    const testimonialRows = staticTestimonials.map((t) => ({
      slug: t.slug,
      name: t.name,
      role: t.role,
      city: t.city,
      category: t.category,
      quote: t.quote,
      stars: t.stars,
      full_story: t.fullStory,
      author_about: t.author.about,
      author_organisation: t.author.organisation,
      author_industry: t.author.industry,
      matter_service: t.matter.service,
      matter_year: t.matter.year,
      matter_outcome: t.matter.outcome,
      status: "approved",
    }));
    const r1 = await supabase.from("practice_areas").upsert(areaRows as never, { onConflict: "slug" });
    const r2 = await supabase.from("testimonials").upsert(testimonialRows as never, { onConflict: "slug" });
    setImporting(false);
    if (r1.error || r2.error) {
      toast.error(r1.error?.message ?? r2.error?.message ?? "Import failed.");
      return;
    }
    toast.success("Website content imported. You can now edit it here.");
    loadAll();
  };

  const setAppointmentStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("appointment_requests").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    toast.success(`Request marked ${status}.`);
  };

  const removeRow = async (table: "appointment_requests" | "testimonials" | "practice_areas" | "case_enquiries", id: string) => {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast.error(error.message);
    if (table === "appointment_requests") setAppointments((p) => p.filter((r) => r.id !== id));
    if (table === "testimonials") setTestimonials((p) => p.filter((r) => r.id !== id));
    if (table === "practice_areas") setAreas((p) => p.filter((r) => r.id !== id));
    if (table === "case_enquiries") setEnquiries((p) => p.filter((r) => r.id !== id));
    toast.success("Deleted.");
  };

  const setTestimonialStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("testimonials").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    setTestimonials((p) => p.map((t) => (t.id === id ? { ...t, status } : t)));
    toast.success(`Testimonial ${status}.`);
  };

  const saveTestimonial = async () => {
    if (!editTestimonial) return;
    const { id, ...fields } = editTestimonial;
    const { error } = await supabase.from("testimonials").update(fields as never).eq("id", id);
    if (error) return toast.error(error.message);
    setTestimonials((p) => p.map((t) => (t.id === id ? editTestimonial : t)));
    setEditTestimonial(null);
    toast.success("Testimonial saved.");
  };

  const saveArea = async () => {
    if (!editArea?.title) return toast.error("A title is required.");
    const payload = {
      slug: editArea.slug || slugify(editArea.title),
      title: editArea.title,
      tagline: editArea.tagline ?? "",
      overview: editArea.overview ?? "",
      key_services: editArea.key_services ?? [],
      experience: editArea.experience ?? [],
      sort_order: editArea.sort_order ?? areas.length,
    };
    const { error } = editArea.id
      ? await supabase.from("practice_areas").update(payload as never).eq("id", editArea.id)
      : await supabase.from("practice_areas").insert(payload as never);
    if (error) return toast.error(error.message);
    setEditArea(null);
    toast.success("Practice area saved.");
    loadAll();
  };

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-gold" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center px-4 bg-muted/40">
        <div className="max-w-md w-full bg-card border border-border rounded-lg p-8 text-center space-y-4">
          <ShieldCheck className="h-8 w-8 text-gold mx-auto" aria-hidden="true" />
          <h1 className="font-serif text-2xl font-bold">Admin access needed</h1>
          <p className="font-sans text-sm text-muted-foreground">
            You are signed in as {session?.user.email}. If this is the firm's first
            admin account, claim access below.
          </p>
          <Button onClick={claimAdmin} disabled={claiming} className="bg-gold text-accent-foreground hover:brightness-110">
            {claiming && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Claim admin access
          </Button>
          <Button variant="ghost" onClick={() => supabase.auth.signOut()} className="w-full">
            Sign out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Helmet>
        <title>Admin Dashboard | AFRCAR Advocates</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <header className="border-b border-border bg-card">
        <div className="container flex items-center justify-between py-4 gap-4">
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">AFRCAR Admin</h1>
            <p className="font-sans text-xs text-muted-foreground">{session?.user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/">View site</Link>
            </Button>
            <Button variant="outline" size="sm" onClick={loadAll} disabled={fetching}>
              <RefreshCw className={`h-4 w-4 ${fetching ? "animate-spin" : ""}`} aria-hidden="true" />
              <span className="sr-only">Refresh</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={async () => {
                await supabase.auth.signOut();
                navigate("/admin/login", { replace: true });
              }}
            >
              <LogOut className="h-4 w-4 mr-1" aria-hidden="true" /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <Tabs defaultValue="appointments">
          <TabsList className="h-auto flex flex-wrap justify-start">
            <TabsTrigger value="appointments">
              Appointments ({appointments.length})
            </TabsTrigger>
            <TabsTrigger value="testimonials">
              Testimonials ({testimonials.length})
            </TabsTrigger>
            <TabsTrigger value="areas">Practice areas ({areas.length})</TabsTrigger>
            <TabsTrigger value="enquiries">Case enquiries ({enquiries.length})</TabsTrigger>
            <TabsTrigger value="portal">Client matters</TabsTrigger>
            <TabsTrigger value="articles">Articles</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="mt-6"><AdminArticlesTab /></TabsContent>
          <TabsContent value="portal" className="mt-6"><AdminPortalTab reloadKey={portalReloadKey} /></TabsContent>

          <TabsContent value="enquiries" className="mt-6 space-y-4">
            {enquiries.length === 0 && (
              <p className="font-sans text-sm text-muted-foreground">No case enquiries yet.</p>
            )}
            {enquiries.map((q) => (
              <article key={q.id} className="bg-card border border-border rounded-lg p-5 space-y-2">
                <h2 className="font-serif text-lg font-semibold">{q.full_name}</h2>
                <p className="font-sans text-sm text-muted-foreground">
                  {q.email}{q.phone ? ` · ${q.phone}` : ""}{q.organisation ? ` · ${q.organisation}` : ""}
                </p>
                <p className="font-sans text-sm">
                  Re: <Link className="underline" to={`/case-studies/${q.case_slug}`}>{q.case_title}</Link> ·{" "}
                  {new Date(q.created_at).toLocaleString("en-GB", { timeZone: "Africa/Dar_es_Salaam" })} (EAT)
                </p>
                <p className="font-sans text-sm text-muted-foreground whitespace-pre-wrap">{q.message}</p>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" asChild><a href={`mailto:${q.email}`}>Email client</a></Button>
                  {matterByEnquiry[q.id] ? (
                    <Button size="sm" asChild><Link to={`/portal?matter=${matterByEnquiry[q.id]}`}>Open portal page</Link></Button>
                  ) : (
                    <Button size="sm" disabled title="No portal matter linked to this enquiry">No portal matter</Button>
                  )}
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => removeRow("case_enquiries", q.id)}>
                    <Trash2 className="h-4 w-4 mr-1" aria-hidden="true" /> Delete
                  </Button>
                </div>
              </article>
            ))}
          </TabsContent>

          {/* Appointments */}
          <TabsContent value="appointments" className="mt-6 space-y-4">
            {appointments.length === 0 && (
              <p className="font-sans text-sm text-muted-foreground">No appointment requests yet.</p>
            )}
            {appointments.map((a) => (
              <article key={a.id} className="bg-card border border-border rounded-lg p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-lg font-semibold">{a.full_name}</h2>
                    <p className="font-sans text-sm text-muted-foreground">
                      {a.email}
                      {a.phone ? ` · ${a.phone}` : ""}
                    </p>
                  </div>
                  <Badge className={statusTone(a.status)}>{a.status}</Badge>
                </div>
                <p className="font-sans text-sm">
                  <strong>{a.sector}</strong> · {a.preferred_date} at {a.preferred_time} (EAT)
                </p>
                <p className="font-sans text-sm text-muted-foreground whitespace-pre-wrap">{a.message}</p>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Select value={a.status} onValueChange={(v) => setAppointmentStatus(a.id, v)}>
                    <SelectTrigger className="w-44">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`mailto:${a.email}`}>Email client</a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => removeRow("appointment_requests", a.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" aria-hidden="true" /> Delete
                  </Button>
                </div>
              </article>
            ))}
          </TabsContent>

          {/* Testimonials */}
          <TabsContent value="testimonials" className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={importContent} disabled={importing}>
                {importing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Import current website content
              </Button>
            </div>
            {testimonials.length === 0 && (
              <p className="font-sans text-sm text-muted-foreground">
                No testimonials stored yet. Use “Import current website content” to bring in the
                stories already on your site, then edit them here.
              </p>
            )}
            {testimonials.map((t) => (
              <article key={t.id} className="bg-card border border-border rounded-lg p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-lg font-semibold">{t.name}</h2>
                    <p className="font-sans text-sm text-muted-foreground">
                      {t.category}
                      {t.city ? ` · ${t.city}` : ""} · {t.stars}★
                    </p>
                  </div>
                  <Badge className={statusTone(t.status)}>{t.status}</Badge>
                </div>
                <p className="font-sans text-sm text-muted-foreground">“{t.quote}”</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {t.status !== "approved" && (
                    <Button size="sm" className="bg-gold text-accent-foreground hover:brightness-110" onClick={() => setTestimonialStatus(t.id, "approved")}>
                      Approve
                    </Button>
                  )}
                  {t.status !== "rejected" && (
                    <Button size="sm" variant="outline" onClick={() => setTestimonialStatus(t.id, "rejected")}>
                      Reject
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => setEditTestimonial(t)}>
                    <Pencil className="h-4 w-4 mr-1" aria-hidden="true" /> Edit
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => removeRow("testimonials", t.id)}>
                    <Trash2 className="h-4 w-4 mr-1" aria-hidden="true" /> Delete
                  </Button>
                </div>
              </article>
            ))}
          </TabsContent>

          {/* Practice areas */}
          <TabsContent value="areas" className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                className="bg-gold text-accent-foreground hover:brightness-110"
                onClick={() => setEditArea({ key_services: [], experience: [] })}
              >
                <Plus className="h-4 w-4 mr-1" aria-hidden="true" /> New practice area
              </Button>
              <Button variant="outline" size="sm" onClick={importContent} disabled={importing}>
                {importing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Import current website content
              </Button>
            </div>
            {areas.length === 0 && (
              <p className="font-sans text-sm text-muted-foreground">
                No practice areas stored yet. Import your current website content to start editing them here.
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {areas.map((p) => (
                <article key={p.id} className="bg-card border border-border rounded-lg p-5 space-y-2">
                  <h2 className="font-serif text-lg font-semibold">{p.title}</h2>
                  <p className="font-sans text-sm text-muted-foreground">{p.tagline}</p>
                  <p className="font-sans text-xs text-muted-foreground">
                    {(p.key_services ?? []).length} services · {(p.experience ?? []).length} highlights
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" onClick={() => setEditArea(p)}>
                      <Pencil className="h-4 w-4 mr-1" aria-hidden="true" /> Edit
                    </Button>
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => removeRow("practice_areas", p.id)}>
                      <Trash2 className="h-4 w-4 mr-1" aria-hidden="true" /> Delete
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Edit testimonial dialog */}
      <Dialog open={!!editTestimonial} onOpenChange={(o) => !o && setEditTestimonial(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif">Edit testimonial</DialogTitle>
          </DialogHeader>
          {editTestimonial && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Client name</Label>
                <Input
                  value={editTestimonial.name}
                  onChange={(e) => setEditTestimonial({ ...editTestimonial, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input
                    value={editTestimonial.role ?? ""}
                    onChange={(e) => setEditTestimonial({ ...editTestimonial, role: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input
                    value={editTestimonial.city ?? ""}
                    onChange={(e) => setEditTestimonial({ ...editTestimonial, city: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Practice area</Label>
                <Select
                  value={editTestimonial.category}
                  onValueChange={(v) => setEditTestimonial({ ...editTestimonial, category: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter((c) => c !== "All").map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Rating (1–5)</Label>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={editTestimonial.stars}
                  onChange={(e) =>
                    setEditTestimonial({ ...editTestimonial, stars: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Short quote</Label>
                <Textarea
                  rows={3}
                  value={editTestimonial.quote}
                  onChange={(e) => setEditTestimonial({ ...editTestimonial, quote: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Full story (one paragraph per line)</Label>
                <Textarea
                  rows={6}
                  value={(editTestimonial.full_story ?? []).join("\n")}
                  onChange={(e) =>
                    setEditTestimonial({
                      ...editTestimonial,
                      full_story: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTestimonial(null)}>Cancel</Button>
            <Button className="bg-gold text-accent-foreground hover:brightness-110" onClick={saveTestimonial}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit practice area dialog */}
      <Dialog open={!!editArea} onOpenChange={(o) => !o && setEditArea(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif">
              {editArea?.id ? "Edit practice area" : "New practice area"}
            </DialogTitle>
          </DialogHeader>
          {editArea && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={editArea.title ?? ""}
                  onChange={(e) => setEditArea({ ...editArea, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Web address name (leave blank to generate)</Label>
                <Input
                  value={editArea.slug ?? ""}
                  onChange={(e) => setEditArea({ ...editArea, slug: slugify(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label>Tagline</Label>
                <Input
                  value={editArea.tagline ?? ""}
                  onChange={(e) => setEditArea({ ...editArea, tagline: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Overview</Label>
                <Textarea
                  rows={5}
                  value={editArea.overview ?? ""}
                  onChange={(e) => setEditArea({ ...editArea, overview: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Key services — one per line, as “Name | description”</Label>
                <Textarea
                  rows={5}
                  value={(editArea.key_services ?? []).map((s) => `${s.title} | ${s.desc}`).join("\n")}
                  onChange={(e) =>
                    setEditArea({
                      ...editArea,
                      key_services: e.target.value
                        .split("\n")
                        .filter(Boolean)
                        .map((line) => {
                          const [title, ...rest] = line.split("|");
                          return { title: title.trim(), desc: rest.join("|").trim() };
                        }),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Relevant experience — one highlight per line</Label>
                <Textarea
                  rows={4}
                  value={(editArea.experience ?? []).join("\n")}
                  onChange={(e) =>
                    setEditArea({
                      ...editArea,
                      experience: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditArea(null)}>Cancel</Button>
            <Button className="bg-gold text-accent-foreground hover:brightness-110" onClick={saveArea}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
