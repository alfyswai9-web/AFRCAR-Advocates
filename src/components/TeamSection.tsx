import { motion } from "framer-motion";
import alfredImg from "@/assets/alfred-swai.jpg";
import carolineImg from "@/assets/caroline-ngailo.jpg";

const team = [
  {
    name: "Alfred Lawrence Swai",
    role: "Managing Partner",
    image: alfredImg,
    bio: "Alfred is a seasoned advocate with extensive experience in civil litigation, corporate law, and land disputes. He founded AFRCAR Advocates with a vision to deliver accessible, high-quality legal solutions across Tanzania.",
  },
  {
    name: "Caroline Winfrid Ngailo",
    role: "Senior Associate",
    image: carolineImg,
    bio: "Caroline brings sharp expertise in family law, employment law, and commercial transactions. Her dedication to client advocacy and meticulous legal research make her an invaluable asset to the firm.",
  },
];

const TeamSection = () => (
  <section id="team" className="py-20 bg-muted/30">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="font-sans text-sm uppercase tracking-[0.25em] text-gold">Our Attorneys</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">Meet the Team</h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-card rounded-lg overflow-hidden shadow-md border border-border group"
          >
            <div className="overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                width={512}
                height={640}
                loading="lazy"
                className="w-full h-80 object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 text-center">
              <h3 className="font-serif text-xl font-bold text-primary">{member.name}</h3>
              <p className="text-gold font-sans text-sm font-semibold mt-1 uppercase tracking-wider">{member.role}</p>
              <p className="text-muted-foreground font-sans text-sm mt-3 leading-relaxed">{member.bio}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
