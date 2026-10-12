import { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { usePracticeAreas } from "@/hooks/useSiteContent";
import { caseStudies } from "@/data/caseStudies";

type Pick = { slug: string; reason: string };
type Result = { summary: string; practiceAreas: Pick[]; caseStudies: Pick[] };

const LegalMatchSection = () => {
  const areas = usePracticeAreas();
  const [issue, setIssue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);
    if (issue.trim().length < 15) return setError("Please describe your issue in a little more detail.");
    setLoading(true);
    const { data, error: fnErr } = await supabase.functions.invoke("legal-match", {
      body: {
        issue,
        areas: areas.map((a) => ({ slug: a.slug, title: a.title, summary: a.overview?.[0] ?? "" })),
        cases: caseStudies.map((c) => ({ slug: c.slug, title: c.title, summary: c.summary })),
      },
    });
    setLoading(false);
    if (fnErr || data?.error) {
      let msg = data?.error;
      try { msg = msg ?? (await (fnErr as any)?.context?.json())?.error; } catch { /* ignore */ }
      return setError(msg ?? "Could not get a recommendation. Please try again.");
    }
    setResult(data as Result);
  };

  const pa = (result?.practiceAreas ?? []).map((p) => ({ ...p, item: areas.find((a) => a.slug === p.slug) })).filter((p) => p.item);
  const cs = (result?.caseStudies ?? []).map((p) => ({ ...p, item: caseStudies.find((c) => c.slug === p.slug) })).filter((p) => p.item);

  return (
    <section id="legal-match" className="py-20 bg-secondary" aria-labelledby="legal-match-heading">
      <div className="container max-w-4xl">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-gold" aria-hidden />
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">AI-powered guidance</span>
        </div>
        <h2 id="legal-match-heading" className="mt-3 font-serif text-3xl md:text-4xl font-bold text-primary">Describe your legal issue</h2>
        <div className="w-12 h-0.5 bg-gold mt-4 mb-6" />
        <p className="font-sans text-muted-foreground">Tell us briefly what is happening. We'll suggest the practice areas and past matters most relevant to you. This is not legal advice.</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label htmlFor="legal-issue" className="sr-only">Your legal issue</label>
          <textarea id="legal-issue" value={issue} onChange={(e) => setIssue(e.target.value)} maxLength={3000} rows={5}
            placeholder="e.g. Someone else has a title deed for the plot I bought in Kigamboni..."
            className="w-full rounded-md border border-border bg-card p-4 font-sans text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-gold" />
          <button type="submit" disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 font-sans text-sm font-semibold text-accent-foreground hover:brightness-110 disabled:opacity-60">
            {loading ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Sparkles size={16} aria-hidden />}
            {loading ? "Analysing..." : "Get recommendations"}
          </button>
          {error && <p role="alert" className="font-sans text-sm text-destructive">{error}</p>}
        </form>

        {result && (
          <div className="mt-10 space-y-8" aria-live="polite">
            <p className="font-sans text-foreground/85 italic border-l-4 border-gold pl-4">{result.summary}</p>
            {pa.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-semibold text-primary mb-4">Recommended practice areas</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {pa.map((p) => (
                    <Link key={p.slug} to={`/practice-areas/${p.slug}`} className="group rounded-lg border border-border bg-card p-5 hover:border-gold/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                      <p className="font-serif text-lg font-semibold text-primary flex items-center justify-between">{p.item!.title}<ArrowRight size={16} className="text-gold" aria-hidden /></p>
                      <p className="mt-1 font-sans text-sm text-muted-foreground">{p.reason}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {cs.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-semibold text-primary mb-4">Related case studies</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {cs.map((c) => (
                    <Link key={c.slug} to={`/case-studies/${c.slug}`} className="rounded-lg overflow-hidden border border-border bg-card hover:border-gold/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                      <img src={c.item!.image} alt={c.item!.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                      <div className="p-4">
                        <p className="font-sans text-xs text-muted-foreground">{c.item!.period}</p>
                        <p className="font-serif font-semibold text-primary">{c.item!.title}</p>
                        <p className="mt-1 font-sans text-xs text-muted-foreground">{c.reason}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <a href="#contact" className="inline-block font-sans text-sm font-semibold text-primary hover:text-gold">Ready to talk? Book a free consultation →</a>
          </div>
        )}
      </div>
    </section>
  );
};

export default LegalMatchSection;
