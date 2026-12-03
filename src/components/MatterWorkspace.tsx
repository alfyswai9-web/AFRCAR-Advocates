import { useCallback, useEffect, useState } from "react";
import { Send, CalendarPlus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { eatDateToISO, portalDate, toEATInput } from "@/data/portalOverview";

type Event = Tables<"matter_events">;
const kinds: Record<string, string> = { appointment: "Appointment", court_date: "Court date", deadline: "Deadline" };
const blankEvent = { title: "", kind: "appointment", time: "", location: "", notes: "" };

const MatterWorkspace = ({ matterId, asFirm = false }: { matterId: string; asFirm?: boolean }) => {
  const [messages, setMessages] = useState<Tables<"matter_messages">[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [userId, setUserId] = useState<string>();
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [eventDraft, setEventDraft] = useState(blankEvent);
  const load = useCallback(async () => {
    const [m, e] = await Promise.all([
      supabase.from("matter_messages").select("*").eq("matter_id", matterId).order("created_at"),
      supabase.from("matter_events").select("*").eq("matter_id", matterId).order("starts_at"),
    ]);
    setLoading(false); setError(Boolean(m.error || e.error));
    if (!m.error) setMessages(m.data ?? []);
    if (!e.error) setEvents(e.data ?? []);
  }, [matterId]);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id));
    load();
    const timer = window.setInterval(load, 30000);
    const visible = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", visible);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", visible); };
  }, [load]);
  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!userId || !draft.trim() || sending) return;
    setSending(true);
    const { error } = await supabase.from("matter_messages").insert({ matter_id: matterId, sender_id: userId, body: draft.trim() });
    setSending(false);
    if (error) return toast.error("Message could not be sent. Your draft is still here.");
    setDraft(""); toast.success("Message sent."); load();
  };
  const edit = (event?: Event) => {
    setEditing(event?.id ?? "new");
    setEventDraft(event ? { title: event.title, kind: event.kind, time: toEATInput(event.starts_at), location: event.location, notes: event.notes } : blankEvent);
  };
  const saveEvent = async (event: React.FormEvent) => {
    event.preventDefault();
    const startsAt = eatDateToISO(eventDraft.time);
    if (!startsAt || !eventDraft.title.trim() || !editing || saving) return toast.error("Enter a title and a valid date.");
    setSaving(true);
    const values = { matter_id: matterId, title: eventDraft.title.trim(), kind: eventDraft.kind, starts_at: startsAt, location: eventDraft.location.trim(), notes: eventDraft.notes.trim() };
    const { error } = editing === "new" ? await supabase.from("matter_events").insert(values) : await supabase.from("matter_events").update(values).eq("id", editing).eq("matter_id", matterId);
    setSaving(false);
    if (error) return toast.error("Could not save this date. Please try again.");
    setEditing(null); toast.success("Date saved to the client portal."); load();
  };
  const remove = async (event: Event) => {
    if (!window.confirm(`Remove “${event.title}” from the matter calendar?`)) return;
    setSaving(true); const { error } = await supabase.from("matter_events").delete().eq("id", event.id).eq("matter_id", matterId); setSaving(false);
    if (error) return toast.error("Could not remove this date.");
    if (editing === event.id) setEditing(null);
    toast.success("Date removed."); load();
  };
  return <Tabs defaultValue="messages" className="min-w-0 border-t border-border pt-5">
    <TabsList className="h-auto max-w-full flex-wrap gap-1"><TabsTrigger value="messages">Private messages</TabsTrigger><TabsTrigger value="dates">Appointments & deadlines</TabsTrigger></TabsList>
    {error && <p role="alert" className="mt-3 text-sm text-destructive">Could not load messages or dates. <Button variant="link" onClick={load}>Try again</Button></p>}
    {loading && <Loader2 aria-label="Loading messages and dates" className="mt-4 h-5 w-5 animate-spin text-gold" />}
    <TabsContent value="messages" className="space-y-4 pt-3">
      {!loading && !error && messages.length === 0 && <p className="font-sans text-sm text-muted-foreground">No messages yet.</p>}
      <ol aria-label="Matter messages" className="max-h-80 space-y-4 overflow-y-auto pr-2" aria-live="polite">
        {messages.map((message) => <li key={message.id} className={`border-l-2 pl-4 ${message.sender_id === userId ? "border-gold" : "border-border"}`}>
          <p className="font-sans text-xs text-muted-foreground"><strong className="text-primary">{message.sender_id === userId ? "You" : message.sender_is_firm ? "AFRCAR Advocates" : "Client"}</strong> · {portalDate(message.created_at)} EAT</p>
          <p className="mt-1 whitespace-pre-wrap break-words font-sans text-sm text-foreground">{message.body}</p>
        </li>)}
      </ol>
      <form onSubmit={send} className="space-y-2">
        <Label htmlFor={`message-${matterId}`}>{asFirm ? "Reply to this matter" : "Message your advocate"}</Label>
        <Textarea id={`message-${matterId}`} required maxLength={4000} value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} />
        <Button type="submit" disabled={sending || !draft.trim() || !userId}><Send />{sending ? "Sending…" : "Send message"}</Button>
      </form>
    </TabsContent>
    <TabsContent value="dates" className="space-y-4 pt-3">
      {asFirm && !editing && <Button variant="outline" size="sm" onClick={() => edit()}><CalendarPlus />Add date</Button>}
      {asFirm && editing && <form onSubmit={saveEvent} className="space-y-4 border-b border-border pb-5">
        <div className="flex items-center justify-between"><h3 className="font-serif text-xl font-semibold">{editing === "new" ? "Add date" : "Edit date"}</h3><Button type="button" variant="ghost" size="icon" aria-label="Cancel date editing" disabled={saving} onClick={() => setEditing(null)}><X /></Button></div>
        <div className="space-y-2"><Label htmlFor={`event-title-${matterId}`}>Title</Label><Input id={`event-title-${matterId}`} required maxLength={200} value={eventDraft.title} onChange={(e) => setEventDraft({ ...eventDraft, title: e.target.value })} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label>Type</Label><Select value={eventDraft.kind} onValueChange={(kind) => setEventDraft({ ...eventDraft, kind })}><SelectTrigger aria-label="Date type"><SelectValue /></SelectTrigger><SelectContent>{Object.entries(kinds).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div>
          <div className="min-w-0 space-y-2"><Label htmlFor={`event-time-${matterId}`}>Date and time (EAT)</Label><Input className="min-w-0" id={`event-time-${matterId}`} type="datetime-local" required value={eventDraft.time} onChange={(e) => setEventDraft({ ...eventDraft, time: e.target.value })} /></div>
        </div>
        <div className="space-y-2"><Label htmlFor={`event-location-${matterId}`}>Location or meeting link</Label><Input id={`event-location-${matterId}`} maxLength={300} value={eventDraft.location} onChange={(e) => setEventDraft({ ...eventDraft, location: e.target.value })} /></div>
        <div className="space-y-2"><Label htmlFor={`event-notes-${matterId}`}>Notes</Label><Textarea id={`event-notes-${matterId}`} maxLength={2000} value={eventDraft.notes} onChange={(e) => setEventDraft({ ...eventDraft, notes: e.target.value })} /></div>
        <Button disabled={saving} type="submit">Save date</Button>
      </form>}
      {!loading && !error && events.length === 0 && <p className="font-sans text-sm text-muted-foreground">No appointments or deadlines scheduled.</p>}
      <ul className="divide-y divide-border">{events.map((event) => <li key={event.id} className="py-4">
        <div className="flex items-start justify-between gap-2"><div className="min-w-0">
          <p className="font-sans text-xs font-semibold text-gold">{kinds[event.kind]}{new Date(event.starts_at).getTime() < Date.now() ? " · Past" : " · Upcoming"}</p>
          <h3 className="mt-1 break-words font-serif text-xl font-semibold text-primary">{event.title}</h3>
          <p className="font-sans text-sm">{portalDate(event.starts_at)} EAT</p>
          {event.location && <p className="mt-1 break-words font-sans text-sm text-muted-foreground">{event.location}</p>}
          {event.notes && <p className="mt-2 whitespace-pre-wrap break-words font-sans text-sm">{event.notes}</p>}
        </div>{asFirm && <div className="flex shrink-0"><Button variant="ghost" size="icon" disabled={saving} title="Edit date" aria-label={`Edit ${event.title}`} onClick={() => edit(event)}><Pencil /></Button><Button variant="ghost" size="icon" disabled={saving} title="Remove date" aria-label={`Remove ${event.title}`} onClick={() => remove(event)}><Trash2 /></Button></div>}</div>
      </li>)}</ul>
    </TabsContent>
  </Tabs>;
};

export default MatterWorkspace;