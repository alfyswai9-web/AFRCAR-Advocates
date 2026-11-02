import { useRef, useState } from "react";
import { toast } from "sonner";
import { FileText, Loader2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { documentPath, MAX_UPLOAD_BYTES } from "@/data/matterStatus";

type Props = {
  matterId: string;
  docs: Tables<"matter_documents">[];
  asFirm?: boolean;
  onChange: () => void;
};

const MatterDocuments = ({ matterId, docs, asFirm = false, onChange }: Props) => {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const upload = async (file: File) => {
    if (file.size > MAX_UPLOAD_BYTES) return toast.error("Files must be 20 MB or smaller.");
    setBusy(true);
    const { data: u, error: authError } = await supabase.auth.getUser();
    if (authError || !u.user) { setBusy(false); return toast.error("Please sign in again before uploading."); }
    const path = documentPath(matterId, file.name);
    const up = await supabase.storage.from("matter-documents").upload(path, file);
    if (up.error) {
      setBusy(false);
      return toast.error("Upload failed. Please try again.");
    }
    const { error } = await supabase.from("matter_documents").insert({
      matter_id: matterId,
      file_path: path,
      file_name: file.name.slice(0, 255),
      uploaded_by: u.user.id,
      uploaded_by_firm: asFirm,
    });
    setBusy(false);
    if (error) return toast.error("Upload failed. Please try again.");
    toast.success("Document uploaded.");
    onChange();
  };

  const open = async (path: string) => {
    const { data, error } = await supabase.storage.from("matter-documents").createSignedUrl(path, 60);
    if (error || !data) return toast.error("Couldn't open this document.");
    window.open(data.signedUrl, "_blank", "noopener");
  };

  return (
    <div className="space-y-3">
      {docs.length === 0 && <p className="font-sans text-sm text-muted-foreground">No documents yet.</p>}
      <ul className="space-y-2">
        {docs.map((d) => (
          <li key={d.id} className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2">
            <button onClick={() => open(d.file_path)} className="flex min-w-0 items-center gap-2 text-left font-sans text-sm text-primary hover:text-gold">
              <FileText className="h-4 w-4 flex-none text-gold" aria-hidden />
              <span className="truncate">{d.file_name}</span>
            </button>
            <span className="flex-none font-sans text-xs text-muted-foreground">
              {d.uploaded_by_firm ? "From AFRCAR" : asFirm ? "From client" : "You"} ·{" "}
              {new Date(d.created_at).toLocaleDateString("en-GB", { timeZone: "Africa/Dar_es_Salaam" })}
            </span>
          </li>
        ))}
      </ul>
      <input ref={input} type="file" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = ""; }} />
      <Button variant="outline" size="sm" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Upload className="mr-1 h-4 w-4" />} Upload document
      </Button>
    </div>
  );
};

export default MatterDocuments;
