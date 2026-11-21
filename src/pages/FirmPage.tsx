import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import FaqSection from "@/components/FaqSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import { Button } from "@/components/ui/button";
import { team } from "@/data/team";

const SITE = "https://afrcar-advocates.lovable.app";
const pages = {
  about: {
    path: "/about", label: "About Us", heading: "About AFRCAR Advocates",
    title: "About AFRCAR Advocates | Dar es Salaam Law Firm, Tanzania",
    description: "Meet AFRCAR Advocates, a law firm in Dar es Salaam, Tanzania, advising individuals and businesses on land, corporate, family and civil litigation matters.",
    intro: "A Dar es Salaam law firm working with individuals, businesses and communities on their legal matters in Tanzania.",
    type: "AboutPage",
  },
  services: {
    path: "/services", label: "Services", heading: "Legal Services in Tanzania",
    title: "Legal Services in Tanzania | AFRCAR Advocates, Dar es Salaam",
    description: "Explore AFRCAR Advocates' legal services in Tanzania: land disputes, corporate and commercial law, civil litigation, employment, family law and more.",
    intro: "Explore our practice areas, from land and property matters to business contracts, employment disputes and family law. Each practice page includes services and related case studies.",
    type: "CollectionPage",
  },
  team: {
    path: "/team", label: "Team", heading: "Our Advocates in Dar es Salaam",
    title: "Our Lawyers in Dar es Salaam, Tanzania | AFRCAR Advocates",
    description: "Meet AFRCAR Advocates partners Alfred Lawrence Swai and Caroline Winfrid Ngailo in Dar es Salaam, Tanzania. View their profiles and practice areas.",
    intro: "Meet Alfred Lawrence Swai and Caroline Winfrid Ngailo. Read their profiles, explore their areas of practice and contact an advocate about your matter.",
    type: "CollectionPage",
  },
  faqs: {
    path: "/faqs", label: "FAQs", heading: "Legal Questions in Tanzania",
    title: "Legal FAQs in Tanzania | Consultations & Fees | AFRCAR Advocates",
    description: "Answers to common questions about legal consultations in Tanzania, documents to bring, fees and working with AFRCAR Advocates in Dar es Salaam.",
    intro: "Find answers about meeting an advocate, preparing your documents and discussing legal fees. For advice on your circumstances, contact our team directly.",
    type: "WebPage",
  },
};

const AboutContent = () => (
  <section className="container py-16">
    <div className="grid gap-12 lg:grid-cols-2">
      <div className="space-y-6">
        <h2 className="font-serif text-3xl font-bold text-primary">Legal advice shaped around your matter</h2>
        <p className="font-sans leading-relaxed text-muted-foreground">AFRCAR Advocates is based in Dar es Salaam, Tanzania. Our work covers civil litigation, land and property, corporate and commercial matters, and family law, alongside the practice areas listed in our services directory.</p>
        <p className="font-sans leading-relaxed text-muted-foreground">We aim to understand your circumstances, explain the relevant legal issues and discuss the available options. Advice on a transaction or dispute depends on its documents, facts and applicable Tanzanian law.</p>
        <h3 className="font-serif text-2xl font-semibold text-primary">Our commitment</h3>
        <p className="font-sans leading-relaxed text-muted-foreground">Integrity, professional responsibility and client-centred advocacy guide our approach. Our mission is to provide accessible, ethical legal services for individuals, businesses and communities in Tanzania.</p>
        <Button asChild variant="outline"><Link to="/services">Explore our services <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
      </div>
      <div>
        <h2 className="mb-6 font-serif text-3xl font-bold text-primary">Meet our partners</h2>
        <div className="grid grid-cols-2 gap-5">
          {team.map((member) => (
            <Link key={member.slug} to={`/team/${member.slug}`} className="group min-w-0">
              <img src={member.image} alt={member.name} width={512} height={640} loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-primary group-hover:text-gold">{member.name}</h3>
              <p className="mt-1 font-sans text-sm text-muted-foreground">{member.role}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const FirmPage = ({ page }: { page: keyof typeof pages }) => {
  const content = pages[page];
  const url = `${SITE}${content.path}`;
  useEffect(() => { window.scrollTo(0, 0); }, [page]);
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{content.title}</title>
        <meta name="description" content={content.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={content.title} />
        <meta property="og:description" content={content.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={content.title} />
        <meta name="twitter:description" content={content.description} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org", "@graph": [
            { "@type": content.type, "@id": `${url}#page`, url, name: content.title, description: content.description, inLanguage: "en", isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#organization` } },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: content.label, item: url },
            ] },
          ],
        })}</script>
      </Helmet>
      <Navbar />
      <main>
        <header className="border-b border-border bg-secondary py-12 md:py-16">
          <div className="container">
            <nav aria-label="Breadcrumb" className="mb-6 font-sans text-sm text-muted-foreground"><Link to="/" className="hover:text-gold">Home</Link><span className="mx-3" aria-hidden="true">/</span><span aria-current="page">{content.label}</span></nav>
            <h1 className="max-w-3xl font-serif text-4xl font-bold text-primary md:text-5xl">{content.heading}</h1>
            <p className="mt-5 max-w-3xl font-sans leading-relaxed text-muted-foreground">{content.intro}</p>
          </div>
        </header>
        {page === "about" && <AboutContent />}
        {page === "services" && <ServicesSection />}
        {page === "team" && <TeamSection />}
        {page === "faqs" && <FaqSection />}
        <section className="border-t border-border py-14">
          <div className="container flex flex-wrap items-center justify-between gap-6">
            <div><h2 className="font-serif text-2xl font-bold text-primary">Discuss your legal matter</h2><p className="mt-2 font-sans text-muted-foreground">Contact AFRCAR Advocates in Dar es Salaam, Tanzania.</p></div>
            <Button asChild><Link to="/contact">Request a consultation <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
};

export default FirmPage;