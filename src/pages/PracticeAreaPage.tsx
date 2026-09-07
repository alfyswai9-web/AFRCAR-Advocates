import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Briefcase, Scale } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import NotFound from "./NotFound";
import PracticeGallery from "@/components/PracticeGallery";
import { usePracticeAreas } from "@/hooks/useSiteContent";

const PracticeAreaPage = () => {
  const { slug } = useParams();
  const practiceAreas = usePracticeAreas();
  const area = slug ? practiceAreas.find((p) => p.slug === slug) : undefined;

  if (!area) return <NotFound />;

  const others = practiceAreas.filter((p) => p.slug !== area.slug).slice(0, 4);

  const siteUrl = "https://afrcar-advocates.lovable.app";
  const pageUrl = `${siteUrl}/practice-areas/${area.slug}`;
  const pageTitle = `${area.title} Lawyers in Tanzania | AFRCAR Advocates`.slice(0, 60);
  const pageDescription = area.tagline.replace(/\s+/g, " ").trim().slice(0, 155);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": `${pageUrl}#service`,
        name: `${area.title} — AFRCAR ADVOCATES`,
        description: area.overview,
        url: pageUrl,
        slogan: area.tagline,
        areaServed: { "@type": "Country", name: "Tanzania" },
        serviceType: area.title,
        provider: {
          "@type": "LegalService",
          name: "AFRCAR ADVOCATES",
          url: siteUrl,
          telephone: "+255625807831",
          email: "info@Afrcaradvocates.com",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${area.title} services`,
          itemListElement: area.keyServices.map((svc, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: {
              "@type": "Service",
              name: svc.title,
              description: svc.desc,
              serviceType: area.title,
              provider: { "@type": "LegalService", name: "AFRCAR ADVOCATES", url: siteUrl },
              areaServed: { "@type": "Country", name: "Tanzania" },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Practice Areas", item: `${siteUrl}/#services` },
          { "@type": "ListItem", position: 3, name: area.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="AFRCAR Advocates" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Navbar />

      {/* Breadcrumb + Hero */}
      <section className="relative bg-primary text-primary-foreground py-24">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-sm text-primary-foreground/70">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              </li>
              <li aria-hidden>›</li>
              <li>
                <Link to="/#services" className="hover:text-gold transition-colors">Practice Areas</Link>
              </li>
              <li aria-hidden>›</li>
              <li aria-current="page" className="text-gold">{area.title}</li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/40 bg-gold/10 mb-6">
              <Scale size={16} className="text-gold" aria-hidden />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">Practice Area</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">{area.title}</h1>
            <p className="mt-4 font-serif italic text-xl text-primary-foreground/80">{area.tagline}</p>
            <div className="w-12 h-0.5 bg-gold mt-6" />
            <p className="mt-6 font-sans text-base leading-relaxed text-primary-foreground/85">{area.overview}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/#appointment"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-accent-foreground font-sans text-sm font-semibold rounded hover:brightness-110 transition"
              >
                Request consultation <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                to="/#services"
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/30 text-primary-foreground font-sans text-sm font-semibold rounded hover:border-gold hover:text-gold transition"
              >
                <ArrowLeft size={16} aria-hidden /> All practice areas
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key services + experience */}
      <section className="py-20 bg-background">
        <div className="container grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">What we do</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-primary">Key services</h2>
            <div className="w-12 h-0.5 bg-gold mt-4 mb-10" />

            <div className="space-y-6">
              {area.keyServices.map((svc, i) => (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex gap-4 p-5 rounded-lg border border-border bg-card hover:border-gold/50 transition-colors"
                >
                  <CheckCircle2 className="text-gold shrink-0 mt-1" size={20} aria-hidden />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-primary">{svc.title}</h3>
                    <p className="mt-1 font-sans text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <aside>
            <div className="p-6 rounded-lg border border-border bg-muted/30 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase size={18} className="text-gold" aria-hidden />
                <h2 className="font-serif text-lg font-semibold text-primary">Relevant experience</h2>
              </div>
              <ul className="space-y-3">
                {area.experience.map((e) => (
                  <li key={e} className="flex gap-2 font-sans text-sm text-foreground leading-relaxed">
                    <span className="text-gold mt-0.5" aria-hidden>▸</span>
                    {e}
                  </li>
                ))}
              </ul>
              <Link
                to="/#appointment"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-4 py-2.5 font-sans text-sm font-semibold text-accent-foreground transition hover:brightness-110"
              >
                Discuss your matter
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <PracticeGallery area={area} />

      {/* Other practice areas */}
      <section className="py-20 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Explore</span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-primary">Other practice areas</h2>
            </div>
            <Link to="/#services" className="hidden sm:inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-gold hover:gap-2 transition-all">
              View all <ArrowRight size={14} aria-hidden />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {others.map((p) => (
              <Link
                key={p.slug}
                to={`/practice-areas/${p.slug}`}
                className="group p-6 rounded-lg border border-border bg-card hover:border-gold/60 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <h3 className="font-serif text-base font-semibold text-primary">{p.title}</h3>
                <p className="mt-1 font-sans text-xs text-muted-foreground line-clamp-2">{p.tagline}</p>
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

export default PracticeAreaPage;
