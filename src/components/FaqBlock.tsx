import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type Faq = { q: string; a: string };

type Props = {
  faqs: Faq[];
  eyebrow?: string;
  heading?: string;
  className?: string;
  /** Set false when another FAQPage block on the same page already emits JSON-LD */
  emitJsonLd?: boolean;
};

export const faqJsonLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

const FaqBlock = ({
  faqs,
  eyebrow = "FAQ",
  heading = "Frequently Asked Questions",
  className = "py-20 bg-secondary",
  emitJsonLd = true,
}: Props) => (
  <section className={className} id="faq">
    {emitJsonLd && (
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd(faqs))}</script>
      </Helmet>
    )}
    <div className="container max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="font-sans text-sm uppercase tracking-[0.2em] text-gold">{eyebrow}</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 text-foreground">{heading}</h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border rounded-lg px-6"
            >
              <AccordionTrigger className="font-serif text-left text-foreground hover:text-gold transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-sans leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FaqBlock;
