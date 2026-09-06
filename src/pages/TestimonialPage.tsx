import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Quote, Star, MapPin, Briefcase, Calendar, CheckCircle2, ChevronRight, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import NotFound from "./NotFound";
import { useTestimonials } from "@/hooks/useSiteContent";

const TestimonialPage = () => {
  const { slug } = useParams();
  const testimonials = useTestimonials();
  const testimonial = slug ? testimonials.find((t) => t.slug === slug) : undefined;

  if (!testimonial) return <NotFound />;

  const t = testimonial;
  const sameCategory = testimonials.filter(
    (o) => o.slug !== t.slug && o.category === t.category
  );
  const others = testimonials.filter(
    (o) => o.slug !== t.slug && o.category !== t.category
  );
  const related = sameCategory.concat(others).slice(0, 3);
  const relatedCount = sameCategory.length;

  const initials = t.name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  const siteUrl = "https://afrcar-advocates.lovable.app";
  const pageUrl = `${siteUrl}/testimonials/${t.slug}`;
  const pageTitle = `${t.name} — ${t.category} Client Story | AFRCAR Advocates`.slice(0, 60);
  const pageDescription = `${t.quote.replace(/\s+/g, " ").trim()}`.slice(0, 155);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Review",
        "@id": `${pageUrl}#review`,
        url: pageUrl,
        name: `${t.category} client story — ${t.name}`,
        reviewBody: t.fullStory.join(" "),
        datePublished: t.matter.year,
        author: {
          "@type": "Person",
          name: t.name,
          jobTitle: t.role,
          worksFor: { "@type": "Organization", name: t.author.organisation },
          address: { "@type": "PostalAddress", addressLocality: t.city, addressCountry: "TZ" },
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: t.stars,
          bestRating: 5,
          worstRating: 1,
        },
        itemReviewed: {
          "@type": "LegalService",
          name: "AFRCAR Advocates",
          url: siteUrl,
          areaServed: "Tanzania",
          serviceType: t.matter.service,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Testimonials", item: `${siteUrl}/#testimonials` },
          { "@type": "ListItem", position: 3, name: t.name, item: pageUrl },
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
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="AFRCAR Advocates" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Navbar />

      <section className="bg-primary text-primary-foreground py-24">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 font-sans text-sm text-primary-foreground/70">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1"
                >
                  <Home size={14} aria-hidden="true" /> Home
                </Link>
              </li>
              <li aria-hidden="true" className="flex items-center">
                <ChevronRight size={14} className="text-primary-foreground/40" />
              </li>
              <li>
                <Link
                  to="/#testimonials"
                  className="hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1"
                >
                  Testimonials
                </Link>
              </li>
              <li aria-hidden="true" className="flex items-center">
                <ChevronRight size={14} className="text-primary-foreground/40" />
              </li>
              <li aria-current="page" className="text-gold truncate max-w-[16rem] sm:max-w-none">
                {t.name}
              </li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Link
              to="/#testimonials"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 text-xs uppercase tracking-wider mb-6"
            >
              {t.category}
            </Link>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Client story: {t.name}
            </h1>
            <div className="flex items-center gap-1 mb-4" aria-label={`Rated ${t.stars} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  size={18}
                  className={j < t.stars ? "fill-gold text-gold" : "text-primary-foreground/30"}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="font-sans text-lg text-primary-foreground/85 italic">"{t.quote}"</p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-20">
        <div className="container grid lg:grid-cols-3 gap-12">
          {/* Full content */}
          <article className="lg:col-span-2">
            <Quote className="text-gold mb-6" size={32} aria-hidden="true" />
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6">In their own words</h2>
            <div className="space-y-5">
              {t.fullStory.map((para, i) => (
                <p key={i} className="font-sans text-base md:text-lg leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 rounded-lg border border-border p-6 bg-muted/40">
              <h3 className="font-serif text-xl font-bold mb-4">About the matter</h3>
              <dl className="grid sm:grid-cols-3 gap-4 font-sans text-sm">
                <div>
                  <dt className="text-muted-foreground mb-1 flex items-center gap-1.5">
                    <Briefcase size={14} aria-hidden="true" /> Service
                  </dt>
                  <dd className="font-medium">{t.matter.service}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1 flex items-center gap-1.5">
                    <Calendar size={14} aria-hidden="true" /> Year
                  </dt>
                  <dd className="font-medium">{t.matter.year}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground mb-1 flex items-center gap-1.5">
                    <CheckCircle2 size={14} aria-hidden="true" /> Outcome
                  </dt>
                  <dd className="font-medium">{t.matter.outcome}</dd>
                </div>
              </dl>
            </div>
          </article>

          {/* Author profile snippet */}
          <aside className="lg:col-span-1">
            <div className="rounded-lg border border-border p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-full bg-primary text-gold flex items-center justify-center font-serif text-lg font-bold"
                  aria-hidden="true"
                >
                  {initials}
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold">{t.name}</p>
                  <p className="font-sans text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground mb-4">{t.author.about}</p>
              <ul className="font-sans text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <MapPin size={14} className="text-gold" aria-hidden="true" /> {t.city}
                </li>
                <li className="flex items-center gap-2">
                  <Briefcase size={14} className="text-gold" aria-hidden="true" /> {t.author.organisation}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-gold" aria-hidden="true" /> {t.author.industry}
                </li>
              </ul>

              <Link
                to="/#contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-md bg-gold text-primary font-sans font-semibold hover:brightness-110 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Discuss a similar matter <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Related */}
        <div className="container mt-16">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-6">
            <h2 className="font-serif text-2xl font-bold">Related stories</h2>
            <span className="font-sans text-sm text-muted-foreground">
              {relatedCount > 0
                ? `More from ${t.category}`
                : "Other client experiences"}
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((o) => (
              <Link
                key={o.slug}
                to={`/testimonials/${o.slug}`}
                className="block rounded-lg border border-border p-6 hover:border-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="text-[10px] uppercase tracking-wider text-gold">{o.category}</span>
                <p className="font-sans text-sm text-muted-foreground mt-3 line-clamp-3 italic">"{o.quote}"</p>
                <p className="font-serif font-semibold mt-4">{o.name}</p>
                <p className="font-sans text-xs text-muted-foreground">{o.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default TestimonialPage;
