import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-[85vh] flex items-center">
    <img src={heroBg} alt="Dar es Salaam skyline" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-navy/75" />
    <div className="relative container py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <div className="w-16 h-0.5 bg-gold mb-8" />
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-cream leading-tight">
          AFRCAR<br />Advocates
        </h1>
        <p className="mt-6 font-sans text-lg md:text-xl text-cream/80 font-light">
          Lawyers in Dar es Salaam, Tanzania
        </p>
        <p className="mt-4 font-sans text-cream/60 max-w-lg leading-relaxed">
          Legal advice and representation for individuals and businesses in Tanzania. Speak to our advocates about land and property disputes, corporate law, civil litigation or family law.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="px-8 py-3 bg-gold text-accent-foreground font-sans font-semibold rounded hover:brightness-110 transition">
            Get Started
          </a>
          <a href="#services" className="px-8 py-3 border border-cream/30 text-cream font-sans font-medium rounded hover:bg-cream/10 transition">
            Our Services
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
