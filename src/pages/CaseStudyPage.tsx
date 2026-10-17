import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, MapPin, Landmark, Building2, CheckCircle2, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import NotFound from "./NotFound";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { usePracticeAreas } from "@/hooks/useSiteContent";
import CaseEnquiryDialog from "@/components/CaseEnquiryDialog";
import { caseStudySearchTopics } from "@/data/caseStudySeo";

const SITE = "https://afrcar-advocates.lovable.app";

const CaseStudyPage = () => {
  const { slug } = useParams();
  const practiceAreas = usePracticeAreas();
  const cs = slug ? getCaseStudy(slug) : undefined;
  if (!cs) return <NotFound />;

  const area = practiceAreas.find((p) => p.slug === cs.areaSlug);
  const areaTitle = area?.title ?? "Practice area";
  const related = caseStudies.filter((c) => c.slug !== cs.slug && c.areaSlug === cs.areaSlug)
    .concat(caseStudies.filter((c) => c.areaSlug !== cs.areaSlug))
    .slice(0, 3);
  const url = `${SITE}/case-studies/${cs.slug}`;
  const searchTopic = caseStudySearchTopics[cs.slug] ?? cs.title;
  const searchTitle = `${searchTopic} in Tanzania | AFRCAR`;
  const searchDescription = `${searchTopic} in Tanzania: an AFRCAR Advocates case study in ${cs.location}. Read the challenge, approach and outcomes.`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: cs.title,
        description: searchDescription,
        datePublished: cs.date,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        publisher: { "@id": `${SITE}/#organization` },
        inLanguage: "en",
        contentLocation: { "@type": "Place", name: cs.location },
        author: { "@type": "LegalService", name: "AFRCAR ADVOCATES", url: SITE },
        about: areaTitle,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: areaTitle, item: `${SITE}/practice-areas/${cs.areaSlug}` },
          { "@type": "ListItem", position: 3, name: cs.title, item: url },
        ],
      },
    ],
  };

  const facts = [
    { icon: CalendarDays, label: "Period", value: cs.period },
    { icon: MapPin, label: "Location", value: cs.location },
    { icon: Landmark, label: "Forum", value: cs.forum },
    { icon: Building2, label: "Client", value: cs.client },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{searchTitle}</title>
        <meta name="description" content={searchDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={searchTitle} />
        <meta property="og:description" content={searchDescription} />
        <meta name="twitter:title" content={searchTitle} />
        <meta name="twitter:description" content={searchDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Navbar />

      <header className="relative pt-32 pb-20 bg-primary overflow-hidden">
        <img src={cs.image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary" />
        <div className="container relative">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 font-sans text-sm text-primary-foreground/80">
            <Link to="/" className="hover:text-gold">Home</Link>
            <ChevronRight size={14} aria-hidden />
            <Link to={`/practice-areas/${cs.areaSlug}`} className="hover:text-gold">{areaTitle}</Link>
            <ChevronRight size={14} aria-hidden />
            <span className="text-gold">Case study</span>
          </nav>
          <p className="mt-6 font-sans text-sm text-gold">{areaTitle} · Tanzania case study</p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="mt-6 max-w-4xl font-serif text-4xl md:text-5xl font-bold text-primary-foreground leading-tight">
            {cs.title}
          </motion.h1>
          <p className="mt-5 max-w-3xl font-sans text-lg text-primary-foreground/85">{cs.summary}</p>
        </div>
      </header>

      <main className="container py-16 grid lg:grid-cols-3 gap-12">
        <article className="lg:col-span-2 space-y-12">
          <img src={cs.image} alt={cs.imageAlt} width={1280} height={720}
            className="w-full aspect-video object-cover rounded-lg border border-border" />

          <section>
            <h2 className="font-serif text-2xl font-bold text-primary">The challenge</h2>
            <div className="w-12 h-0.5 bg-gold mt-3 mb-5" />
            <p className="font-sans text-foreground/85 leading-relaxed">{cs.challenge}</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-primary">Our approach</h2>
            <div className="w-12 h-0.5 bg-gold mt-3 mb-5" />
            <ol className="space-y-4">
              {cs.approach.map((a, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex-none h-8 w-8 rounded-full bg-primary text-primary-foreground font-serif font-bold flex items-center justify-center">{i + 1}</span>
                  <p className="font-sans text-foreground/85 leading-relaxed pt-1">{a}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-lg bg-secondary p-8 border-l-4 border-gold">
            <h2 className="font-serif text-2xl font-bold text-primary">Outcome</h2>
            <ul className="mt-5 space-y-3">
              {cs.outcome.map((o, i) => (
                <li key={i} className="flex gap-3 font-sans text-foreground/85">
                  <CheckCircle2 size={20} className="flex-none text-gold mt-0.5" aria-hidden />{o}
                </li>
              ))}
            </ul>
          </section>

          <p className="font-sans text-xs text-muted-foreground italic">
            Client identities and commercially sensitive details are anonymised in line with our duty of confidentiality.
          </p>
        </article>

        <aside className="space-y-8">
          <div className="rounded-lg border border-border bg-card p-6 space-y-5">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-3">
                <f.icon size={18} className="text-gold flex-none mt-0.5" aria-hidden />
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">{f.label}</p>
                  <p className="font-sans text-sm font-medium text-foreground">{f.value}</p>
                </div>
              </div>
            ))}
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">Services</p>
              <div className="flex flex-wrap gap-2">
                {cs.services.map((s) => (
                  <span key={s} className="rounded-full bg-secondary px-3 py-1 font-sans text-xs text-primary">{s}</span>
                ))}
              </div>
            </div>
          </div>
          <Link to={`/practice-areas/${cs.areaSlug}`}
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-primary hover:text-gold">
            <ArrowLeft size={16} aria-hidden /> Back to {areaTitle}
          </Link>
          <CaseEnquiryDialog caseSlug={cs.slug} caseTitle={cs.title} />
        </aside>
      </main>

      <section className="bg-secondary py-16">
        <div className="container">
          <h2 className="font-serif text-2xl font-bold text-primary mb-8">More case studies</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link key={r.slug} to={`/case-studies/${r.slug}`}
                className="group rounded-lg overflow-hidden bg-card border border-border hover:border-gold/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <img src={r.image} alt={r.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="p-5">
                  <p className="font-sans text-xs text-muted-foreground">{r.period}</p>
                  <p className="mt-1 font-serif text-lg font-semibold text-primary">{r.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default CaseStudyPage;
