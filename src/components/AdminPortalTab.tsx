import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import MatterDocuments from "@/components/MatterDocuments";
import MatterWorkspace from "@/components/MatterWorkspace";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { matterStatuses, statusLabel } from "@/data/matterStatus";

const AdminPortalTab = ({ reloadKey = 0, focusId }: { reloadKey?: number; focusId?: string | null }) => {
  const [matters, setMatters] = useState<Tables<"client_matters">[]>([]);
  const [updates, setUpdates] = useState<Tables<"matter_updates">[]>([]);
  const [docs, setDocs] = useState<Tables<"matter_documents">[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const [m, u, d] = await Promise.all([
      supabase.from("client_matters").select("*").order("created_at", { ascending: false }),
      supabase.from("matter_updates").select("*").order("created_at", { ascending: false }),
      supabase.from("matter_documents").select("*").order("created_at", { ascending: false }),
    ]);
    setMatters(m.data ?? []); setUpdates(u.data ?? []); setDocs(d.data ?? []);
  }, []);
  useEffect(() => { load(); }, [load, reloadKey]);

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("client_matters").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Status updated."); load();
  };

  const postUpdate = async (id: string) => {
    const message = (drafts[id] ?? "").trim();
    if (!message) return;
    const { error } = await supabase.from("matter_updates").insert({ matter_id: id, message: message.slice(0, 4000) });
    if (error) return toast.error(error.message);
    setDrafts((d) => ({ ...d, [id]: "" })); toast.success("Update posted to the client."); load();
  };

  if (matters.length === 0)
    return <p className="font-sans text-sm text-muted-foreground">No portal matters yet.</p>;

  return (
    <div className="space-y-4">
      {matters.filter((m) => !focusId || m.id === focusId).map((m) => (
        <article key={m.id} className="space-y-4 rounded-lg border border-border bg-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-gold">{m.reference}</p>
              <h2 className="font-serif text-lg font-semibold">{m.title}</h2>
              <p className="font-sans text-sm text-muted-foreground">{m.client_name} · {m.client_email}</p>
            </div>
            <label className="font-sans text-sm">
              <span className="sr-only">Status</span>
              <select className="rounded-md border border-border bg-background px-2 py-1.5 text-sm" value={m.status} onChange={(e) => setStatus(m.id, e.target.value)}>
                {matterStatuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Textarea placeholder="Write an update the client will see…" value={drafts[m.id] ?? ""} onChange={(e) => setDrafts((d) => ({ ...d, [m.id]: e.target.value }))} />
              <Button size="sm" onClick={() => postUpdate(m.id)}>Post update</Button>
              <ul className="space-y-2 pt-2">
                {updates.filter((u) => u.matter_id === m.id).slice(0, 5).map((u) => (
                  <li key={u.id} className="font-sans text-xs text-muted-foreground">
                    {new Date(u.created_at).toLocaleString("en-GB", { timeZone: "Africa/Dar_es_Salaam" })} — <span className="text-foreground">{u.message}</span>
                  </li>
                ))}
              </ul>
            </div>
            <MatterDocuments matterId={m.id} docs={docs.filter((d) => d.matter_id === m.id)} asFirm onChange={load} />
          </div>
          <MatterWorkspace matterId={m.id} asFirm />
        </article>
      ))}
    </div>
  );
};

export default AdminPortalTab;
