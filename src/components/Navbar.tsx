import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import afrcarLogo from "@/assets/afrcar-logo.png";
import { Button } from "@/components/ui/button";

const navLinkClass =
  "font-sans text-sm font-medium text-foreground hover:text-gold transition-colors";
const ctaClass =
  "ml-2 px-5 py-2 bg-gold text-accent-foreground font-sans text-sm font-semibold rounded hover:brightness-110 transition";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const links: { label: string; href: string; route?: boolean }[] = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "/about", route: true },
    { label: "Services", href: "/services", route: true },
    { label: "Team", href: "/team", route: true },
    { label: "FAQs", href: "/faqs", route: true },
    { label: "Resources", href: "#resources" },
    { label: "Articles", href: "#articles" },
    { label: "Contact", href: "/contact", route: true },
    { label: "Client Portal", href: "/portal", route: true },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-sm py-2">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:0625807831" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone size={14} /> 0625 807 831
            </a>
            <a href="mailto:info@Afrcaradvocates.com" className="hidden sm:flex items-center gap-1.5 hover:text-gold transition-colors">
              <Mail size={14} /> info@Afrcaradvocates.com
            </a>
          </div>
          <span className="hidden md:block">Dar Es Salaam, Tanzania</span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <a href={onHome ? "#home" : "/#home"} className="flex items-center gap-3">
            <img src={afrcarLogo} alt="AFRCAR Advocates logo" width={44} height={48} className="shrink-0" />
            <div className="leading-none">
              <span className="font-serif text-xl font-bold tracking-wide text-primary">AFRCAR</span>
              <span className="block text-[10px] font-sans uppercase tracking-[0.3em] text-muted-foreground mt-0.5">Advocates</span>
            </div>
          </a>

          <div className="hidden 2xl:flex items-center gap-4">
            {links.map((l) =>
              l.route ? (
                <Link key={l.href} to={l.href} className={navLinkClass}>
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.href}
                  href={onHome ? l.href : `/${l.href}`}
                  className={navLinkClass}
                >
                  {l.label}
                </a>
              )
            )}
            {onHome ? (
              <a href="#contact" className={ctaClass}>
                Free Consultation
              </a>
            ) : (
              <Link to="/contact" className={ctaClass}>
                Free Consultation
              </Link>
            )}
          </div>

          <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="2xl:hidden text-foreground">
            {open ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {open && (
          <div className="2xl:hidden max-h-[70vh] overflow-y-auto border-t border-border bg-background pb-4">
            {links.map((l) =>
              l.route ? (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3 font-sans text-sm text-foreground hover:bg-muted"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.href}
                  href={onHome ? l.href : `/${l.href}`}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3 font-sans text-sm text-foreground hover:bg-muted"
                >
                  {l.label}
                </a>
              )
            )}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
