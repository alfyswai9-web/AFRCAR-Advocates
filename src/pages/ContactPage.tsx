import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Timer,
  HandCoins,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import AppointmentForm from "@/components/AppointmentForm";
import { team } from "@/data/team";

const SITE = "https://afrcar-advocates.lovable.app";
const PHONE_DISPLAY = "+255 625 807 831";
const PHONE_TEL = "tel:+255625807831";
const PHONE_LOCAL = "0625 807 831";
const EMAIL = "info@afrcaradvocates.com";
const WHATSAPP_HREF = `https://wa.me/255625807831?text=${encodeURIComponent(
  "Hello AFRCAR Advocates, I'd like to make an enquiry."
)}`;
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126915.66399030498!2d39.1856!3d-6.7924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4bae169a3731%3A0x940f6abac62960!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2s!4v1700000000000";

const url = `${SITE}/contact`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact AFRCAR Advocates",
      description:
        "Contact AFRCAR Advocates in Dar es Salaam, Tanzania by phone, WhatsApp or email, or request an appointment with our advocates.",
      url,
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: {
        "@type": "LegalService",
        "@id": `${SITE}/#organization`,
        name: "AFRCAR ADVOCATES",
        telephone: "+255625807831",
        email: EMAIL,
        url: SITE,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mavuno House, 4th Floor, Posta Mpya",
          addressLocality: "Dar es Salaam",
          addressRegion: "Dar es Salaam",
          addressCountry: "TZ",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Contact", item: url },
      ],
    },
  ],
};

const methods = [
  {
    icon: MapPin,
    label: "Office",
    value: "Mavuno House, 4th Floor, Posta Mpya (near Askari Monument), Dar es Salaam, Tanzania",
    note: "Meetings by appointment. We also attend your premises or meet remotely by video call.",
    href: "#office",
    hrefLabel: "See on map",
  },
  {
    icon: Phone,
    label: "Phone",
    value: PHONE_DISPLAY,
    note: `Call ${PHONE_LOCAL} from within Tanzania.`,
    href: PHONE_TEL,
    hrefLabel: "Call now",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with a lawyer",
    note: "The quickest route for a short question or to send documents.",
    href: WHATSAPP_HREF,
    hrefLabel: "Open WhatsApp",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    note: "Send your documents and a short summary of your matter.",
    href: `mailto:${EMAIL}`,
    hrefLabel: "Write an email",
  },
];

const steps = [
  {
    icon: ShieldCheck,
    title: "Your enquiry is confidential",
    body: "Everything you send is treated as privileged from the first message, whether or not you instruct us.",
  },
  {
    icon: Timer,
    title: "We reply within one working day",
    body: "Telephone, email and WhatsApp enquiries are answered the same day where possible, and always within one working day.",
  },
  {
    icon: HandCoins,
    title: "The initial consultation is free",
    body: "We listen to your matter, explain how we can help, and agree fees transparently before any work begins.",
  },
];

const ContactPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Contact AFRCAR Advocates | Dar es Salaam, Tanzania</title>
      <meta
        name="description"
        content="Contact AFRCAR Advocates in Dar es Salaam, Tanzania. Call +255 625 807 831, message us on WhatsApp or email info@afrcaradvocates.com. Free initial consultation."
      />
      <link rel="canonical" href={url} />
      <meta property="og:title" content="Contact AFRCAR Advocates" />
      <meta
        property="og:description"
        content="Contact AFRCAR Advocates in Dar es Salaam, Tanzania by phone, WhatsApp or email, or request an appointment with our advocates."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>

    <Navbar />

    <header className="relative pt-32 pb-20 bg-primary overflow-hidden">
      <div className="container relative">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1 font-sans text-sm text-primary-foreground/80"
        >
          <Link to="/" className="hover:text-gold">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden />
          <span className="text-gold">Contact</span>
        </nav>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-6 max-w-3xl font-serif text-4xl md:text-5xl font-bold text-primary-foreground leading-tight"
        >
          Contact AFRCAR Advocates
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 max-w-2xl font-sans text-lg text-primary-foreground/85"
        >
          Reach our Dar es Salaam office by phone, WhatsApp or email, or request
          an appointment below. The initial consultation is free and every
          enquiry is treated in confidence.
        </motion.p>
      </div>
    </header>

    <main>
      <section className="container -mt-10 relative z-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-lg border border-border bg-card p-6 flex flex-col shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary">
                <m.icon size={20} className="text-gold" aria-hidden />
              </span>
              <h2 className="mt-4 font-serif text-lg font-semibold text-primary">
                {m.label}
              </h2>
              <p className="mt-1 font-sans text-sm font-medium text-foreground break-all">
                {m.value}
              </p>
              <p className="mt-2 font-sans text-xs text-muted-foreground leading-relaxed">
                {m.note}
              </p>
              <a
                href={m.href}
                {...(m.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-primary hover:text-gold transition-colors"
              >
                {m.hrefLabel}
                <ArrowRight size={15} aria-hidden />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="office"
        className="container py-20 grid lg:grid-cols-2 gap-12 items-start"
      >
        <div>
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Our Office
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-primary">
            Dar es Salaam, Tanzania
          </h2>
          <div className="w-12 h-0.5 bg-gold mt-4" />

          <dl className="mt-8 space-y-6">
            <div className="flex gap-4">
              <MapPin size={20} className="flex-none text-gold mt-0.5" aria-hidden />
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Address
                </dt>
                <dd className="mt-1 font-sans text-sm text-foreground">
                  Mavuno House, 4th Floor, Posta Mpya (near Askari Monument), Dar es Salaam, Tanzania
                </dd>
                <dd className="mt-1 font-sans text-xs text-muted-foreground">
                  We represent clients before courts, tribunals and regulators
                  in all regions of Tanzania.
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock size={20} className="flex-none text-gold mt-0.5" aria-hidden />
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Working hours
                </dt>
                <dd className="mt-1 font-sans text-sm text-foreground">
                  Monday to Friday, 8:00 AM – 5:00 PM (East Africa Time)
                </dd>
                <dd className="mt-1 font-sans text-xs text-muted-foreground">
                  Urgent matters for existing clients are handled outside these
                  hours through the emergency contact arranged on instruction.
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone size={20} className="flex-none text-gold mt-0.5" aria-hidden />
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Telephone
                </dt>
                <dd className="mt-1 font-sans text-sm text-foreground">
                  <a href={PHONE_TEL} className="hover:text-gold transition-colors">
                    {PHONE_DISPLAY}
                  </a>{" "}
                  <span className="text-muted-foreground">
                    ({PHONE_LOCAL} within Tanzania)
                  </span>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail size={20} className="flex-none text-gold mt-0.5" aria-hidden />
              <div>
                <dt className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Email
                </dt>
                <dd className="mt-1 font-sans text-sm text-foreground">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="hover:text-gold transition-colors break-all"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 font-sans text-sm font-semibold text-accent-foreground transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              <MessageCircle size={17} className="mr-2" aria-hidden />
              Message on WhatsApp
            </a>
            <a
              href="#appointment"
              className="inline-flex items-center justify-center rounded-md border border-border bg-card px-6 py-3 font-sans text-sm font-semibold text-primary transition hover:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              Request an appointment
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-border shadow-sm">
          <iframe
            title="AFRCAR Advocates – Dar Es Salaam"
            src={MAP_EMBED}
            width="100%"
            height="460"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary text-center">
            What happens after you get in touch
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div
                key={s.title}
                className="rounded-lg bg-card border border-border p-6"
              >
                <s.icon size={22} className="text-gold" aria-hidden />
                <h3 className="mt-4 font-serif text-lg font-semibold text-primary">
                  {s.title}
                </h3>
                <p className="mt-2 font-sans text-sm text-muted-foreground leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20">
        <h2 className="font-serif text-3xl font-bold text-primary text-center">
          Speak to a partner directly
        </h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
        <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {team.map((t) => (
            <div
              key={t.slug}
              className="flex gap-5 rounded-lg border border-border bg-card p-6"
            >
              <img
                src={t.image}
                alt={t.name}
                width={88}
                height={88}
                loading="lazy"
                className="h-[88px] w-[88px] shrink-0 rounded-full object-cover border border-border"
                style={{ height: 88, width: 88 }}
              />
              <div className="min-w-0">
                <Link
                  to={`/team/${t.slug}`}
                  className="font-serif text-lg font-semibold text-primary hover:text-gold transition-colors"
                >
                  {t.name}
                </Link>
                <p className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground mt-0.5">
                  {t.role}
                </p>
                <div className="mt-3 space-y-1.5">
                  <a
                    href={`mailto:${t.email}`}
                    className="flex items-center gap-2 font-sans text-sm text-muted-foreground hover:text-gold transition-colors break-all"
                  >
                    <Mail size={14} className="flex-none" aria-hidden />
                    {t.email}
                  </a>
                  <a
                    href={`tel:${t.phone.replace(/[^\d+]/g, "")}`}
                    className="flex items-center gap-2 font-sans text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    <Phone size={14} className="flex-none" aria-hidden />
                    {t.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AppointmentForm />
    </main>

    <Footer />
    <BackToTop />
    <WhatsAppButton />
  </div>
);

export default ContactPage;
