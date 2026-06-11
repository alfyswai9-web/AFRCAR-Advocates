import { motion } from "framer-motion";
import {
  Globe2,
  History,
  Scale,
  Plane,
  Building2,
  Handshake,
  MapPin,
  Languages,
  Network,
  Briefcase,
} from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const milestones = [
  {
    year: "2008",
    title: "Founding in Dar es Salaam",
    body: "AFRCAR Advocates was established as a boutique Tanzanian practice focused on commercial litigation and corporate advisory for local enterprises.",
  },
  {
    year: "2013",
    title: "East African Expansion",
    body: "Built a referral and co-counsel network across Kenya, Uganda, Rwanda and Burundi to support clients trading within the EAC Common Market.",
  },
  {
    year: "2017",
    title: "Foreign Direct Investment Desk",
    body: "Launched a dedicated FDI desk advising investors entering Tanzania under the Tanzania Investment Act and EPZA/SEZ incentive regimes.",
  },
  {
    year: "2022",
    title: "Cross-Border Disputes Practice",
    body: "Formalised an international arbitration capability handling ICSID, ICC and UNCITRAL-seated matters connected to East and Southern Africa.",
  },
  {
    year: "2026",
    title: "Regional & Diaspora Clients",
    body: "Today we represent multinationals, development finance institutions, diplomatic missions and the Tanzanian diaspora across four continents.",
  },
];

const jurisdictions = [
  { region: "East African Community", countries: ["Tanzania", "Kenya", "Uganda", "Rwanda", "Burundi", "South Sudan", "DRC"] },
  { region: "SADC Corridor", countries: ["Zambia", "Malawi", "Mozambique", "South Africa", "Zimbabwe"] },
  { region: "Investor Origin Markets", countries: ["UK", "UAE", "India", "China", "Türkiye", "Mauritius", "Netherlands", "USA"] },
];

const languages = ["English", "Kiswahili", "French (working)", "Arabic (working)"];

const internationalServices = [
  {
    icon: Building2,
    title: "Foreign Direct Investment",
    body: "TIC certificates of incentive, EPZA/SEZ licensing, sector permits, and structuring of holding vehicles for inbound investment.",
  },
  {
    icon: Handshake,
    title: "Cross-Border M&A and Joint Ventures",
    body: "Acquisitions, joint ventures and shareholder arrangements involving Tanzanian assets, including Fair Competition Commission clearance.",
  },
  {
    icon: Scale,
    title: "International Arbitration",
    body: "Representation in ICC, LCIA, UNCITRAL and ICSID proceedings, plus enforcement of foreign awards under the New York Convention in Tanzania.",
  },
  {
    icon: Plane,
    title: "Immigration & Mobility",
    body: "Class A, B and C residence permits, work permits, CTA passes and family relocation support for expatriate executives and their dependants.",
  },
];

const clientTypes = [
  { icon: Building2, label: "Multinationals entering East Africa" },
  { icon: Briefcase, label: "Development finance institutions (DFIs)" },
  { icon: Globe2, label: "Embassies & diplomatic missions" },
  { icon: Plane, label: "Diaspora Tanzanians managing local assets" },
  { icon: Network, label: "International law firms seeking local counsel" },
  { icon: Handshake, label: "NGOs & donor-funded programmes" },
];

const stats = [
  { value: "18+", label: "Years advising cross-border clients" },
  { value: "20+", label: "Jurisdictions covered via counsel network" },
  { value: "4", label: "Working languages" },
  { value: "ICSID • ICC • UNCITRAL", label: "Arbitral fora" },
];

type LangCode = "en" | "sw" | "fr" | "ar";

const translations: Record<LangCode, {
  label: string;
  dir: "ltr" | "rtl";
  eyebrow: string;
  heading: string;
  body: string;
  name: string;
  namePh: string;
  email: string;
  emailPh: string;
  country: string;
  countryPh: string;
  matter: string;
  matterPh: string;
  preferredLang: string;
  submit: string;
  or: string;
  scheduleCta: string;
  success: string;
}> = {
  en: {
    label: "English",
    dir: "ltr",
    eyebrow: "International Client Enquiry",
    heading: "Seeking Counsel on a Cross‑Border Matter?",
    body: "Whether you are an investor entering Tanzania, a diaspora client managing local assets, or an international firm needing local counsel, we welcome the opportunity to discuss how AFRCAR Advocates can support your objectives.",
    name: "Full name",
    namePh: "Your full name",
    email: "Email address",
    emailPh: "you@company.com",
    country: "Country / jurisdiction",
    countryPh: "e.g. United Kingdom",
    matter: "Brief description of your matter",
    matterPh: "Tell us a little about your enquiry…",
    preferredLang: "Preferred working language",
    submit: "Request a Consultation",
    or: "or",
    scheduleCta: "Book an appointment instead",
    success: "Thank you. Our international desk will be in touch shortly.",
  },
  sw: {
    label: "Kiswahili",
    dir: "ltr",
    eyebrow: "Maombi ya Mteja wa Kimataifa",
    heading: "Unahitaji Ushauri wa Kisheria wa Kuvuka Mipaka?",
    body: "Iwe wewe ni mwekezaji unayeingia Tanzania, mwananchi wa diaspora anayesimamia mali zake nchini, au kampuni ya kimataifa inayohitaji mshauri wa ndani, tunakaribisha fursa ya kujadili jinsi AFRCAR Advocates wanavyoweza kukusaidia.",
    name: "Jina kamili",
    namePh: "Andika jina lako kamili",
    email: "Barua pepe",
    emailPh: "wewe@kampuni.com",
    country: "Nchi / mamlaka",
    countryPh: "mfano, Uingereza",
    matter: "Maelezo mafupi kuhusu suala lako",
    matterPh: "Tueleze kidogo kuhusu ombi lako…",
    preferredLang: "Lugha unayopendelea kufanyia kazi",
    submit: "Omba Mashauriano",
    or: "au",
    scheduleCta: "Au panga miadi",
    success: "Asante. Dawati letu la kimataifa litawasiliana nawe hivi karibuni.",
  },
  fr: {
    label: "Français",
    dir: "ltr",
    eyebrow: "Demande Client International",
    heading: "Besoin d'un conseil sur une affaire transfrontalière ?",
    body: "Que vous soyez un investisseur entrant en Tanzanie, un client de la diaspora gérant des actifs locaux, ou un cabinet international ayant besoin d'un conseil local, nous serions ravis de discuter de la manière dont AFRCAR Advocates peut soutenir vos objectifs.",
    name: "Nom complet",
    namePh: "Votre nom complet",
    email: "Adresse e‑mail",
    emailPh: "vous@entreprise.com",
    country: "Pays / juridiction",
    countryPh: "p. ex. France",
    matter: "Brève description de votre dossier",
    matterPh: "Décrivez brièvement votre demande…",
    preferredLang: "Langue de travail préférée",
    submit: "Demander une consultation",
    or: "ou",
    scheduleCta: "Prendre rendez‑vous",
    success: "Merci. Notre desk international vous recontactera très prochainement.",
  },
  ar: {
    label: "العربية",
    dir: "rtl",
    eyebrow: "استفسار عميل دولي",
    heading: "هل تبحث عن استشارة في قضية عابرة للحدود؟",
    body: "سواء كنت مستثمراً يدخل السوق التنزانية، أو من أبناء المهجر تدير أصولاً محلية، أو شركة محاماة دولية تحتاج إلى مستشار محلي، يسعدنا مناقشة كيف يمكن لمكتب AFRCAR Advocates دعم أهدافك.",
    name: "الاسم الكامل",
    namePh: "اكتب اسمك الكامل",
    email: "البريد الإلكتروني",
    emailPh: "you@company.com",
    country: "الدولة / الاختصاص القضائي",
    countryPh: "مثال: الإمارات العربية المتحدة",
    matter: "وصف موجز لقضيتك",
    matterPh: "أخبرنا قليلاً عن استفسارك…",
    preferredLang: "لغة العمل المفضلة",
    submit: "اطلب استشارة",
    or: "أو",
    scheduleCta: "حجز موعد",
    success: "شكراً لك. سيتواصل معك مكتبنا الدولي قريباً.",
  },
};

const langOrder: LangCode[] = ["en", "sw", "fr", "ar"];

const GlobalReachSection = () => {
  const [lang, setLang] = useState<LangCode>("en");
  const t = translations[lang];
  const [form, setForm] = useState({ name: "", email: "", country: "", matter: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t.success);
    setForm({ name: "", email: "", country: "", matter: "" });
  };

  return (
  <section id="global-reach" className="py-24 bg-card/40">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">
          Global Reach &amp; International Clients
        </span>
        <h2 className="mt-3 font-serif text-4xl font-bold text-foreground">
          A Tanzanian Firm with a<br />Cross-Border Practice
        </h2>
        <div className="w-12 h-0.5 bg-gold mt-4 mb-6" />
        <p className="font-sans text-muted-foreground leading-relaxed">
          From our office in Dar es Salaam, AFRCAR Advocates partners with international
          clients investing, trading and resolving disputes connected to Tanzania and the
          wider East African Community. Our work sits at the meeting point of local
          regulation and global commercial practice.
        </p>
      </motion.div>

      {/* Firm history timeline */}
      <div className="mt-16">
        <div className="flex items-center gap-3 mb-8">
          <History className="text-gold" size={22} />
          <h3 className="font-serif text-2xl font-bold text-foreground">Our History</h3>
        </div>

        <ol className="relative border-l border-gold/30 ml-3 space-y-8">
          {milestones.map((m, i) => (
            <motion.li
              key={m.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="pl-6"
            >
              <span className="absolute -left-[7px] flex h-3 w-3 rounded-full bg-gold" />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {m.year}
              </span>
              <h4 className="mt-1 font-serif text-xl font-bold text-foreground">{m.title}</h4>
              <p className="mt-2 font-sans text-muted-foreground leading-relaxed max-w-2xl">
                {m.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Featured practice area: Cross-Border / International */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20 bg-background border border-border rounded-lg p-8 md:p-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <Globe2 className="text-gold" size={26} />
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Featured Practice Area
          </span>
        </div>
        <h3 className="font-serif text-3xl font-bold text-foreground">
          International Trade &amp; Investment
        </h3>
        <div className="w-10 h-0.5 bg-gold mt-4 mb-6" />
        <p className="font-sans text-muted-foreground leading-relaxed max-w-3xl">
          Our International Trade &amp; Investment group advises foreign investors,
          multinationals and development partners on every stage of their engagement with
          Tanzania &mdash; from market entry and licensing under the Tanzania Investment Act,
          to tax structuring, EAC and SADC trade compliance, and the enforcement of
          contractual rights through litigation or international arbitration.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {internationalServices.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4 p-5 rounded-lg border border-border bg-card"
            >
              <s.icon className="text-gold flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-serif text-lg font-bold text-foreground">{s.title}</h4>
                <p className="mt-1 font-sans text-sm text-muted-foreground leading-relaxed">
                  {s.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Jurisdictions & languages */}
      <div className="mt-20">
        <div className="flex items-center gap-3 mb-8">
          <MapPin className="text-gold" size={22} />
          <h3 className="font-serif text-2xl font-bold text-foreground">
            Jurisdictions We Cover
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {jurisdictions.map((j, i) => (
            <motion.div
              key={j.region}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {j.region}
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {j.countries.map((c) => (
                  <span
                    key={c}
                    className="font-sans text-xs px-3 py-1 rounded-full border border-gold/30 text-foreground bg-background"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-6 flex flex-wrap items-center gap-3 bg-card border border-border rounded-lg p-5"
        >
          <Languages className="text-gold" size={20} />
          <span className="font-sans text-sm font-semibold text-foreground">
            Working languages:
          </span>
          {languages.map((l) => (
            <span
              key={l}
              className="font-sans text-sm text-muted-foreground after:content-['•'] after:ml-3 after:text-gold/50 last:after:hidden"
            >
              {l}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border">
        {stats.map((s) => (
          <div key={s.label} className="bg-background p-6 text-center">
            <div className="font-serif text-2xl md:text-3xl font-bold text-gold">
              {s.value}
            </div>
            <div className="mt-2 font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* International clients we serve */}
      <div className="mt-20 grid md:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-serif text-2xl font-bold text-foreground">
            International Clients We Serve
          </h3>
          <div className="w-10 h-0.5 bg-gold mt-4 mb-6" />
          <p className="font-sans text-muted-foreground leading-relaxed">
            We act as Tanzanian counsel for organisations and individuals whose interests
            cross borders &mdash; combining English-language drafting, international
            best-practice standards and deep familiarity with Tanzanian courts, regulators
            and ministries.
          </p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid gap-3"
        >
          {clientTypes.map((c) => (
            <li
              key={c.label}
              className="flex items-start gap-3 bg-card border border-border rounded-md p-4 hover:border-gold/50 transition-colors"
            >
              <c.icon className="text-gold flex-shrink-0 mt-0.5" size={18} />
              <span className="font-sans text-sm text-foreground">{c.label}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Multilingual CTA + International Client form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        dir={t.dir}
        className="mt-20 bg-card border border-gold/40 rounded-lg p-8 md:p-12"
      >
        {/* Language switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8" dir="ltr">
          <div className="flex items-center gap-2 text-gold">
            <Languages size={18} />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em]">
              {t.preferredLang}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {langOrder.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`font-sans text-xs px-3 py-1.5 rounded-full border transition ${
                  lang === code
                    ? "bg-gold text-accent-foreground border-gold"
                    : "border-gold/30 text-foreground hover:border-gold/60"
                }`}
                aria-pressed={lang === code}
              >
                {translations[code].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className={t.dir === "rtl" ? "text-right" : ""}>
            <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              {t.eyebrow}
            </span>
            <h3 className="mt-3 font-serif text-2xl md:text-3xl font-bold text-foreground">
              {t.heading}
            </h3>
            <div className={`w-10 h-0.5 bg-gold mt-4 mb-6 ${t.dir === "rtl" ? "ml-auto" : ""}`} />
            <p className="font-sans text-muted-foreground leading-relaxed">{t.body}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#appointment"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-sans text-sm text-gold underline-offset-4 hover:underline"
              >
                {t.scheduleCta}
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4" dir={t.dir}>
            <div>
              <Label htmlFor="ir-name" className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {t.name}
              </Label>
              <Input
                id="ir-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t.namePh}
                className="mt-2 bg-background"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="ir-email" className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {t.email}
                </Label>
                <Input
                  id="ir-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t.emailPh}
                  className="mt-2 bg-background"
                />
              </div>
              <div>
                <Label htmlFor="ir-country" className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {t.country}
                </Label>
                <Input
                  id="ir-country"
                  required
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  placeholder={t.countryPh}
                  className="mt-2 bg-background"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="ir-matter" className="font-sans text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {t.matter}
              </Label>
              <Textarea
                id="ir-matter"
                required
                rows={4}
                value={form.matter}
                onChange={(e) => setForm({ ...form, matter: e.target.value })}
                placeholder={t.matterPh}
                className="mt-2 bg-background"
              />
            </div>
            <button
              type="submit"
              className="mt-2 px-8 py-3.5 rounded-md bg-gold text-accent-foreground font-sans font-semibold text-sm hover:brightness-110 transition"
            >
              {t.submit}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  </section>
  );
};

export default GlobalReachSection;