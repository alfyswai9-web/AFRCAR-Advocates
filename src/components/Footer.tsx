import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import afrcarLogoDark from "@/assets/afrcar-logo-dark.png";

const WHATSAPP_HREF = `https://wa.me/255625807831?text=${encodeURIComponent(
  "Hello AFRCAR Advocates, I'd like to make an enquiry."
)}`;

const quickLinks = [
  { label: "Practice Areas", href: "/#services" },
  { label: "Our Team", href: "/#team" },
  { label: "Resources", href: "/#resources" },
  { label: "Request an Appointment", href: "/#appointment" },
];

const contactLines = [
  {
    icon: MapPin,
    text: "Dar es Salaam, Tanzania",
    href: undefined as string | undefined,
    external: false,
  },
  { icon: Phone, text: "+255 625 807 831", href: "tel:+255625807831", external: false },
  { icon: MessageCircle, text: "WhatsApp", href: WHATSAPP_HREF, external: true },
  {
    icon: Mail,
    text: "info@afrcaradvocates.com",
    href: "mailto:info@afrcaradvocates.com",
    external: false,
  },
  {
    icon: Clock,
    text: "Mon – Fri: 8:00 AM – 5:00 PM",
    href: undefined,
    external: false,
  },
];

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container grid gap-10 py-14 md:grid-cols-3">
      <div>
        <div className="flex items-center gap-3">
          <img src={afrcarLogoDark} alt="AFRCAR Advocates logo" width={44} height={48} />
          <div className="leading-none">
            <span className="font-serif text-2xl font-bold">AFRCAR</span>
            <span className="block font-sans text-sm text-primary-foreground/60 mt-0.5">
              Advocates
            </span>
          </div>
        </div>
        <p className="mt-5 max-w-xs font-sans text-sm text-primary-foreground/60 leading-relaxed">
          A Tanzanian law firm providing corporate, commercial, property,
          banking, litigation and regulatory advice from Dar es Salaam.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-lg font-semibold">Get in touch</h2>
        <ul className="mt-5 space-y-3">
          {contactLines.map((c) => (
            <li key={c.text} className="flex items-start gap-3">
              <c.icon size={16} className="mt-0.5 flex-none text-gold" aria-hidden />
              {c.href ? (
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="font-sans text-sm text-primary-foreground/70 hover:text-gold transition-colors break-all"
                >
                  {c.text}
                </a>
              ) : (
                <span className="font-sans text-sm text-primary-foreground/70">
                  {c.text}
                </span>
              )}
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          className="mt-5 inline-flex font-sans text-sm font-semibold text-gold hover:brightness-110 transition"
        >
          Full contact details &rarr;
        </Link>
      </div>

      <div>
        <h2 className="font-serif text-lg font-semibold">Explore</h2>
        <ul className="mt-5 space-y-3">
          <li>
            <Link
              to="/contact"
              className="font-sans text-sm text-primary-foreground/70 hover:text-gold transition-colors"
            >
              Contact Us
            </Link>
          </li>
          {quickLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="font-sans text-sm text-primary-foreground/70 hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4 pt-6 pb-28 md:pb-6">
        <p className="font-sans text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} AFRCAR Advocates. All rights reserved.
        </p>
        <Link
          to="/contact"
          className="font-sans text-sm text-primary-foreground/50 hover:text-gold transition-colors"
        >
          Contact
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;
