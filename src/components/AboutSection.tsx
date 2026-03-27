import { motion } from "framer-motion";
import { Shield, Award, Users } from "lucide-react";

const stats = [
  { icon: Shield, label: "Cases Won", value: "500+" },
  { icon: Award, label: "Years Experience", value: "15+" },
  { icon: Users, label: "Happy Clients", value: "1000+" },
];

const AboutSection = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">About Us</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-foreground">
            Justice Through<br />Dedicated Advocacy
          </h2>
          <div className="w-12 h-0.5 bg-gold mt-4 mb-6" />
          <p className="font-sans text-muted-foreground leading-relaxed">
            AFRCAR Advocates is a premier law firm based in Dar Es Salaam, Tanzania. We are committed to providing exceptional legal services with integrity, professionalism, and a deep understanding of both local and international law.
          </p>
          <p className="mt-4 font-sans text-muted-foreground leading-relaxed">
            Our team of experienced advocates brings a wealth of knowledge across diverse practice areas, ensuring comprehensive legal solutions tailored to each client's unique needs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 gap-6"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center p-6 bg-card rounded-lg border border-border">
              <s.icon className="mx-auto text-gold mb-3" size={28} />
              <span className="block font-serif text-3xl font-bold text-foreground">{s.value}</span>
              <span className="block mt-1 font-sans text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
