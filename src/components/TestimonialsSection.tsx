import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Grace Mwakasege",
    role: "Business Owner",
    quote:
      "AFRCAR Advocates guided us through a complex commercial dispute with professionalism and deep expertise. Their strategic approach saved our company significant resources and led to a favorable outcome.",
    stars: 5,
  },
  {
    name: "Joseph Kimaro",
    role: "Property Developer",
    quote:
      "I was facing a challenging land ownership dispute that had been ongoing for years. The team at AFRCAR resolved the matter efficiently and kept me informed at every stage. Truly outstanding service.",
    stars: 5,
  },
  {
    name: "Amina Hassan",
    role: "HR Director, TanzaCorp Ltd",
    quote:
      "Their employment law expertise is unmatched. AFRCAR helped us restructure our HR policies and handled several labor disputes with remarkable skill. I highly recommend their services.",
    stars: 5,
  },
  {
    name: "David Mushi",
    role: "Family Client",
    quote:
      "During a very difficult family matter, the attorneys at AFRCAR were compassionate, understanding, and fiercely protective of my interests. They made a stressful process manageable.",
    stars: 5,
  },
];

const TestimonialsSection = () => (
  <section className="py-20 bg-primary text-primary-foreground">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="font-sans text-sm uppercase tracking-[0.2em] text-gold">
          Testimonials
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">
          What Our Clients Say
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="bg-navy-light/30 border-gold/10 h-full">
              <CardContent className="p-8">
                <Quote className="text-gold mb-4" size={28} />
                <p className="text-cream/90 font-sans leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="font-serif font-semibold text-cream">
                  {t.name}
                </p>
                <p className="text-sm text-gold-light font-sans">
                  {t.role}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
