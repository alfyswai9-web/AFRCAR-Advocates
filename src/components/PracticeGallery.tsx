import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Images } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { team } from "@/data/team";
import type { PracticeArea } from "@/data/practiceAreas";
import { caseStudiesForArea } from "@/data/caseStudies";

import realEstateImg from "@/assets/practice-real-estate.jpg";
import adrImg from "@/assets/practice-adr.jpg";
import corporateImg from "@/assets/practice-corporate.jpg";
import bankingImg from "@/assets/practice-banking.jpg";
import employmentImg from "@/assets/practice-employment.jpg";
import regulatoryImg from "@/assets/practice-regulatory.jpg";
import energyImg from "@/assets/practice-energy.jpg";
import litigationImg from "@/assets/practice-litigation.jpg";
import ipImg from "@/assets/practice-ip.jpg";
import taxImg from "@/assets/practice-tax.jpg";
import familyImg from "@/assets/practice-family.jpg";
import environmentImg from "@/assets/practice-environment.jpg";
import telecomImg from "@/assets/practice-telecom.jpg";
import officeReception from "@/assets/office-dar-es-salaam.jpg";
import officeMeeting from "@/assets/office-meeting-room.jpg";

const practiceImages: Record<string, string> = {
  "real-estate": realEstateImg,
  "alternative-dispute-resolution": adrImg,
  "corporate-commercial": corporateImg,
  "banking-finance": bankingImg,
  "employment-immigration": employmentImg,
  "regulatory-compliance": regulatoryImg,
  "energy-natural-resources": energyImg,
  "civil-litigation": litigationImg,
  "intellectual-property": ipImg,
  "tax-law": taxImg,
  "family-law": familyImg,
  "environmental-law": environmentImg,
  "telecommunications-technology": telecomImg,
};

interface GalleryItem {
  src: string;
  label: string;
  caption: string;
  kind: string;
  href?: string;
}

const PracticeGallery = ({ area }: { area: PracticeArea }) => {
  const [active, setActive] = useState<GalleryItem | null>(null);
  const navigate = useNavigate();
  const areaImg = practiceImages[area.slug] ?? corporateImg;

  const caseStudies: GalleryItem[] = caseStudiesForArea(area.slug).map((c) => ({
    src: c.image,
    label: c.title,
    caption: `${c.period} · ${c.location} — ${c.outcome[0] ?? c.summary}`,
    kind: "Case study",
    href: `/case-studies/${c.slug}`,
  }));

  const teamPhotos: GalleryItem[] = team.map((m) => ({
    src: m.image,
    label: m.name,
    caption: `${m.role} — advising on ${area.title.toLowerCase()} matters at AFRCAR ADVOCATES.`,
    kind: "Our team",
    href: `/team/${m.slug}`,
  }));

  const offices: GalleryItem[] = [
    {
      src: officeReception,
      label: "Dar Es Salaam — Head office",
      caption: "Our head office reception in Dar Es Salaam. Open Monday to Friday, 8:00 AM – 5:00 PM (EAT).",
      kind: "Office",
    },
    {
      src: officeMeeting,
      label: "Client meeting room",
      caption: "Private consultation and negotiation room where client matters are discussed in confidence.",
      kind: "Office",
    },
  ];

  const groups = [
    { title: "Case studies", items: caseStudies },
    { title: "The team on this practice", items: teamPhotos },
    { title: "Where we meet you", items: offices },
  ].filter((g) => g.items.length > 0);

  return (
    <section className="py-20 bg-background border-t border-border" aria-labelledby="practice-gallery-heading">
      <div className="container">
        <div className="flex items-center gap-2">
          <Images size={18} className="text-gold" aria-hidden />
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">Gallery</span>
        </div>
        <h2 id="practice-gallery-heading" className="mt-3 font-serif text-3xl font-bold text-primary">
          {area.title} in practice
        </h2>
        <div className="w-12 h-0.5 bg-gold mt-4 mb-10" />

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-serif text-xl font-semibold text-primary mb-5">{group.title}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((item, i) => (
                  <motion.button
                    key={item.label + i}
                    type="button"
                    onClick={() => (item.kind === "Case study" && item.href ? navigate(item.href) : setActive(item))}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group text-left rounded-lg overflow-hidden border border-border bg-card hover:border-gold/60 hover:shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                    aria-label={item.kind === "Case study" ? `Read case study: ${item.label}` : `View larger: ${item.label}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={item.src}
                        alt={`${item.kind}: ${item.label}`}
                        loading="lazy"
                        width={1024}
                        height={768}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-primary/85 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-primary-foreground">
                        {item.kind}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="font-serif text-base font-semibold text-primary flex items-center gap-1.5">
                        {item.kind === "Office" && <MapPin size={14} className="text-gold" aria-hidden />}
                        {item.label}
                      </p>
                      <p className="mt-1.5 font-sans text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {item.caption}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="font-serif text-xl text-primary">{active?.label}</DialogTitle>
          <DialogDescription className="font-sans text-sm text-muted-foreground">
            {active?.caption}
          </DialogDescription>
          {active && (
            <img
              src={active.src}
              alt={`${active.kind}: ${active.label}`}
              className="w-full rounded-md object-cover max-h-[60vh]"
            />
          )}
          {active?.href && (
            <Link
              to={active.href}
              className="inline-flex w-fit items-center gap-2 rounded-md bg-gold px-4 py-2 font-sans text-sm font-semibold text-accent-foreground transition hover:brightness-110"
            >
              View full profile
            </Link>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PracticeGallery;
