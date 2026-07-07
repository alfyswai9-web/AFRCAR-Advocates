import { Phone, Mail, MapPin } from "lucide-react";
import { Clock } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-24 bg-background">
    <div className="container">
      <div className="text-center mb-16">
        <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Get In Touch</span>
        <h2 className="mt-3 font-serif text-4xl font-bold text-foreground">Contact Us</h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
      </div>

      <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {[
          { icon: Phone, label: "Call Us", value: "+255 625 807 831", href: "tel:+255625807831" },
          { icon: Mail, label: "Email Us", value: "info@Afrcaradvocates.com", href: "mailto:info@Afrcaradvocates.com", lowercase: true },
          { icon: MapPin, label: "Visit Us", value: "Dar Es Salaam, Tanzania", href: undefined },
          { icon: Clock, label: "Working Hours", value: "Mon – Fri: 8:00 AM – 5:00 PM", href: undefined },
        ].map((c) => (
          <div key={c.label} className="text-center p-8 bg-card rounded-lg border border-border hover:border-gold/40 transition">
            <c.icon className="mx-auto text-gold mb-4" size={28} />
            <h3 className="font-serif text-lg font-semibold text-foreground">{c.label}</h3>
            {c.href ? (
              <a href={c.href} className={`mt-2 block font-sans text-sm text-muted-foreground hover:text-gold transition-colors break-all ${(c as any).lowercase ? "lowercase" : ""}`}>
                {c.value}
              </a>
            ) : (
              <p className="mt-2 font-sans text-sm text-muted-foreground">{c.value}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 max-w-5xl mx-auto rounded-lg overflow-hidden border border-border">
        <iframe
          title="AFRCAR Advocates – Dar Es Salaam"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126915.66399030498!2d39.1856!3d-6.7924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4bae169a3731%3A0x940f6abac62960!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2s!4v1700000000000"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
);

export default ContactSection;
