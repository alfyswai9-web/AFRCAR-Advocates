import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

// AFRCAR ADVOCATES — Tanzanian phone number in international format (no leading 0)
const PHONE = "255718412855";
const MESSAGE = "Hello AFRCAR Advocates, I'd like to make an enquiry.";

const WhatsAppButton = () => {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AFRCAR Advocates on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full shadow-lg flex items-center justify-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      style={{ backgroundColor: "#25D366" }}
    >
      {/* Subtle pulsing ring to draw attention */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full animate-ping opacity-30"
        style={{ backgroundColor: "#25D366" }}
      />
      <MessageCircle size={26} className="relative" fill="currentColor" strokeWidth={0} />
      <span className="sr-only">Chat with us on WhatsApp</span>
    </motion.a>
  );
};

export default WhatsAppButton;