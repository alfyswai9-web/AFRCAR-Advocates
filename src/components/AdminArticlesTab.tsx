import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Post = Tables<"blog_posts">;
const empty = { title: "", category: "Articles", excerpt: "", content: "", image_url: "", image_alt: "" };

const AdminArticlesTab = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
    if (error) toast.error("Could not load articles");
    setPosts(data ?? []);
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const startNew = () => { setEditing(null); setForm(empty); setOpen(true); };
  const startEdit = (p: Post) => {
    setEditing(p.id);
    setForm({ title: p.title, category: p.category, excerpt: p.excerpt, content: p.content, image_url: p.image_url ?? "", image_alt: p.image_alt });
    setOpen(true);
  };

  const save = async (publish: boolean) => {
    if (form.title.trim().length < 3 || form.content.trim().length < 20) {
      toast.error("Add a title and at least a short article body.");
      return;
    }
    if (form.image_url && !/^https:\/\//.test(form.image_url)) { toast.error("Image link must start with https://"); return; }
    setSaving(true);
    const existing = posts.find((p) => p.id === editing);
    const payload = {
      ...form,
      title: form.title.trim(),
      image_url: form.image_url.trim() || null,
      status: publish ? "published" : "draft",
      published_at: publish ? existing?.published_at ?? new Date().toISOString() : null,
    };
    const { error } = editing
      ? await supabase.from("blog_posts").update(payload).eq("id", editing)
      : await supabase.from("blog_posts").insert(payload);
    setSaving(false);
    if (error) { toast.error("Could not save article"); return; }
    toast.success(publish ? "Article published" : "Draft saved");
    setOpen(false);
    load();
  };

  const remove = async (p: Post) => {
    if (!confirm(`Delete "${p.title}"?`)) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", p.id);
    if (error) toast.error("Could not delete"); else { toast.success("Deleted"); load(); }
  };

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">Published articles appear in the Tanzania Legal Articles section of the homepage.</p>
        {!open && <Button onClick={startNew}><Plus size={16} /> New article</Button>}
      </div>

      {open && (
        <Card><CardContent className="p-5 space-y-4">
          <h3 className="font-serif text-lg font-bold text-primary">{editing ? "Edit article" : "New article"}</h3>
          <div><Label htmlFor="a-title">Title</Label><Input id="a-title" value={form.title} onChange={set("title")} maxLength={200} /></div>
          <div><Label htmlFor="a-excerpt">Short summary (shown on the card)</Label><Textarea id="a-excerpt" rows={2} value={form.excerpt} onChange={set("excerpt")} maxLength={400} /></div>
          <div>
            <Label htmlFor="a-content">Article text</Label>
            <Textarea id="a-content" rows={14} value={form.content} onChange={set("content")} />
            <p className="text-xs text-muted-foreground mt-1">Leave a blank line between paragraphs. Put a heading on its own line between **double stars**.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><Label htmlFor="a-img">Image link (optional)</Label><Input id="a-img" placeholder="https://…" value={form.image_url} onChange={set("image_url")} /></div>
            <div><Label htmlFor="a-alt">Image description</Label><Input id="a-alt" value={form.image_alt} onChange={set("image_alt")} maxLength={200} /></div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => save(true)} disabled={saving}>{saving && <Loader2 className="animate-spin" size={16} />} Publish</Button>
            <Button variant="outline" onClick={() => save(false)} disabled={saving}>Save as draft</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
        </CardContent></Card>
      )}

      {loading ? <Loader2 className="animate-spin" /> : posts.length === 0 ? (
        <p className="text-sm text-muted-foreground">No articles written here yet.</p>
      ) : posts.map((p) => (
        <Card key={p.id}><CardContent className="p-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={p.status === "published" ? "default" : "secondary"}>{p.status === "published" ? "Published" : "Draft"}</Badge>
              <span className="text-xs text-muted-foreground">{new Date(p.published_at ?? p.created_at).toLocaleDateString("en-GB", { timeZone: "Africa/Dar_es_Salaam" })}</span>
            </div>
            <p className="font-semibold">{p.title}</p>
            <p className="text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
          </div>
          <div className="flex gap-1 shrink-0">
            <Button size="icon" variant="ghost" aria-label="Edit" onClick={() => startEdit(p)}><Pencil size={16} /></Button>
            <Button size="icon" variant="ghost" aria-label="Delete" onClick={() => remove(p)}><Trash2 size={16} /></Button>
          </div>
        </CardContent></Card>
      ))}
    </div>
  );
};

export default AdminArticlesTab;
