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

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {[
          { icon: Phone, label: "Call Us", value: "0718 412 855", href: "tel:0718412855" },
          { icon: Mail, label: "Email Us", value: "Alfredswai@yahoo.com", href: "mailto:Alfredswai@yahoo.com" },
          { icon: MapPin, label: "Visit Us", value: "Dar Es Salaam, Tanzania", href: undefined },
          { icon: Clock, label: "Working Hours", value: "Mon – Fri: 8:00 AM – 5:00 PM", href: undefined },
        ].map((c) => (
          <div key={c.label} className="text-center p-8 bg-card rounded-lg border border-border hover:border-gold/40 transition">
            <c.icon className="mx-auto text-gold mb-4" size={28} />
            <h3 className="font-serif text-lg font-semibold text-foreground">{c.label}</h3>
            {c.href ? (
              <a href={c.href} className="mt-2 block font-sans text-sm text-muted-foreground hover:text-gold transition-colors break-all">
                {c.value}
              </a>
            ) : (
              <p className="mt-2 font-sans text-sm text-muted-foreground">{c.value}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
