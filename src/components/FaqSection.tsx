import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What areas of law does AFRCAR Advocates specialize in?",
    a: "We specialize in corporate and commercial law, land and property law, employment and labor law, family law, criminal defense, tax law, immigration law, and dispute resolution including arbitration and mediation.",
  },
  {
    q: "How do I schedule a consultation?",
    a: "You can schedule a free initial consultation by calling us at 0625 807 831, emailing info@Afrcaradvocates.com, or filling out the contact form on our website. We typically respond within 24 hours.",
  },
  {
    q: "What should I bring to my first meeting with a lawyer?",
    a: "Bring any documents relevant to your case, such as contracts, correspondence, court papers, or identification documents. A written summary of your situation and a list of questions can also help make the meeting more productive.",
  },
  {
    q: "How are legal fees structured at AFRCAR?",
    a: "Our fee structure depends on the nature of the matter. We offer fixed fees for straightforward work, hourly billing for complex matters, and retainer arrangements for ongoing corporate clients. We discuss fees transparently during the initial consultation.",
  },
  {
    q: "How long does a typical legal case take in Tanzania?",
    a: "Timelines vary significantly depending on the complexity of the matter and the court involved. Simple contract disputes may resolve in a few months, while land or commercial disputes can take one to three years. We always work to resolve matters as efficiently as possible.",
  },
  {
    q: "Do you handle cases outside of Dar es Salaam?",
    a: "Yes. While our office is based in Dar es Salaam, we represent clients across Tanzania and have experience working with courts and tribunals in multiple regions.",
  },
];

const FaqSection = () => (
  <section className="py-20 bg-secondary">
    <div className="container max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="font-sans text-sm uppercase tracking-[0.2em] text-gold">
          FAQ
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 text-foreground">
          Frequently Asked Questions
        </h2>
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

export default FaqSection;
