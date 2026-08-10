import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, Send, X, MapPin, Search, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const categories = [
  "All",
  "Real Estate",
  "Alternative Dispute Resolution",
  "Corporate & Commercial",
  "Banking & Finance",
  "Employment & Immigration",
  "Regulatory & Compliance",
  "Energy & Natural Resources",
  "Civil Litigation",
  "Intellectual Property",
  "Tax Law",
  "Family Law",
  "Environmental Law",
  "Telecommunications & Technology",
];

const testimonials = [
  {
    name: "Grace Mwakasege",
    role: "Business Owner",
    city: "Dar es Salaam",
    category: "Civil Litigation",
    quote:
      "AFRCAR Advocates guided us through a complex commercial dispute with professionalism and deep expertise. Their strategic approach saved our company significant resources and led to a favorable outcome.",
    stars: 5,
  },
  {
    name: "Joseph Kimaro",
    role: "Property Developer",
    city: "Arusha",
    category: "Real Estate",
    quote:
      "I was facing a challenging land ownership dispute that had been ongoing for years. The team at AFRCAR resolved the matter efficiently and kept me informed at every stage. Truly outstanding service.",
    stars: 5,
  },
  {
    name: "Amina Hassan",
    role: "HR Director, TanzaCorp Ltd",
    city: "Mwanza",
    category: "Employment & Immigration",
    quote:
      "Their employment law expertise is unmatched. AFRCAR helped us restructure our HR policies and handled several labor disputes with remarkable skill. I highly recommend their services.",
    stars: 5,
  },
  {
    name: "David Mushi",
    role: "Family Client",
    city: "Dodoma",
    category: "Family Law",
    quote:
      "During a very difficult family matter, the attorneys at AFRCAR were compassionate, understanding, and fiercely protective of my interests. They made a stressful process manageable.",
    stars: 5,
  },
  {
    name: "Esther Mrosso",
    role: "Founder, Jenga Holdings",
    city: "Dar es Salaam",
    category: "Corporate & Commercial",
    quote:
      "From company registration to shareholder agreements, AFRCAR made every step of our corporate restructuring clear and compliant. Their commercial acumen is exceptional.",
    stars: 5,
  },
  {
    name: "Robert Kibona",
    role: "CFO, Mara Microfinance",
    city: "Mwanza",
    category: "Banking & Finance",
    quote:
      "AFRCAR structured our secured lending documentation with precision and ensured BoT regulatory requirements were fully met. A trusted partner for financial transactions.",
    stars: 5,
  },
  {
    name: "Halima Said",
    role: "Creative Director",
    city: "Zanzibar",
    category: "Intellectual Property",
    quote:
      "They registered our trademarks with BRELA and swiftly acted against counterfeiters. I finally feel our brand is protected in Tanzania.",
    stars: 5,
  },
  {
    name: "Patrick Lugendo",
    role: "Managing Partner, Lugendo & Co",
    city: "Dar es Salaam",
    category: "Tax Law",
    quote:
      "AFRCAR represented us in a complex TRA dispute and delivered a settlement that far exceeded our expectations. Their tax knowledge is outstanding.",
    stars: 5,
  },
  {
    name: "Dr. Irene Masanja",
    role: "Project Director, Solar Tanzania",
    city: "Dodoma",
    category: "Energy & Natural Resources",
    quote:
      "Their guidance on licensing and local content compliance was invaluable for our renewable energy project. Professional, thorough, and always available.",
    stars: 5,
  },
];

const FIRM_EMAIL = "info@Afrcaradvocates.com";

const DISPOSABLE_DOMAINS = [
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
];

const LINK_PATTERN = /(https?:\/\/|www\.|<a\s|\[url)/i;
const MIN_SECONDS_BEFORE_SUBMIT = 5;

const makeChallenge = () => {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 2;
  return { a, b, answer: a + b };
};

const TestimonialsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    city: "",
    category: categories[1],
    rating: 5,
    story: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [challenge, setChallenge] = useState(makeChallenge);
  const [attempts, setAttempts] = useState(0);
  const openedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (showForm) {
      openedAtRef.current = Date.now();
      setChallenge(makeChallenge());
      setCaptchaInput("");
    }
  }, [showForm]);

  const q = searchQuery.trim().toLowerCase();
  const filtered = testimonials.filter((t) => {
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    const matchesSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.role.toLowerCase().includes(q) ||
      t.city.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.quote.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const validate = () => {
    const next: Record<string, string> = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const role = formData.role.trim();
    const city = formData.city.trim();
    const story = formData.story.trim();

    if (!name || name.length < 2 || name.length > 100) {
      next.name = "Please enter your full name (2–100 characters).";
    }
    if (!email || email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    } else if (DISPOSABLE_DOMAINS.includes(email.split("@")[1]?.toLowerCase() ?? "")) {
      next.email = "Please use a permanent email address.";
    }
    if (!role || role.length < 2 || role.length > 100) {
      next.role = "Please enter your role or company (2–100 characters).";
    }
    if (city.length > 100) {
      next.city = "City must be 100 characters or fewer.";
    }
    if (!story || story.length < 20 || story.length > 1000) {
      next.story = "Please share your story (20–1,000 characters).";
    } else if (LINK_PATTERN.test(story)) {
      next.story = "Links and HTML are not allowed in your story.";
    } else if (new Set(story.toLowerCase().replace(/[^a-z]/g, "")).size < 6) {
      next.story = "Please write a genuine description of your experience.";
    } else if (/(.)\1{5,}/.test(story)) {
      next.story = "Please remove repeated characters from your story.";
    }
    if (LINK_PATTERN.test(name) || LINK_PATTERN.test(role)) {
      next.name = next.name ?? "Links are not allowed in this field.";
    }

    if (!formData.consent) {
      next.consent = "Please confirm you have permission to share this review.";
    }

    if (Number(captchaInput.trim()) !== challenge.answer) {
      next.captcha = "Incorrect answer. Please try the sum again.";
    }

    if ((Date.now() - openedAtRef.current) / 1000 < MIN_SECONDS_BEFORE_SUBMIT) {
      next.captcha = "Please take a moment to review your submission before sending.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: only bots fill this hidden field.
    if (honeypot.trim() !== "") {
      setSubmitted(true);
      return;
    }

    if (attempts >= 5) {
      setErrors({ captcha: "Too many attempts. Please close the form and try again later." });
      return;
    }

    if (!validate()) {
      setAttempts((a) => a + 1);
      setChallenge(makeChallenge());
      setCaptchaInput("");
      return;
    }

    const subject = encodeURIComponent(`Client testimonial from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nRole/Company: ${formData.role.trim()}\nCity: ${formData.city.trim() || "Not provided"}\nPractice Area: ${formData.category}\nRating: ${formData.rating} out of 5\n\nConsent: I confirm I have permission to share this review and that the information is accurate.\n\nStory:\n${formData.story.trim()}`
    );

    window.location.href = `mailto:${FIRM_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const clearForm = () => {
    setShowForm(false);
    setSubmitted(false);
    setErrors({});
    setHoneypot("");
    setCaptchaInput("");
    setAttempts(0);
    setChallenge(makeChallenge());
    setFormData({
      name: "",
      email: "",
      role: "",
      city: "",
      category: categories[1],
      rating: 5,
      story: "",
      consent: false,
    });
  };

  return (
    <section id="testimonials" className="py-20 bg-primary text-primary-foreground">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="font-sans text-sm uppercase tracking-[0.2em] text-gold">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">
            What Our Clients Say
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Search + practice-area filters */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-foreground/60" aria-hidden="true" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search testimonials by name, role, city, or keyword..."
              aria-label="Search testimonials"
              className="pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-gold"
            />
          </div>

          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} className="text-gold" aria-hidden="true" />
            <span className="text-sm font-sans font-medium text-primary-foreground/80">Filter by practice area</span>
          </div>

          <div className="flex overflow-x-auto pb-2 gap-2 no-scrollbar" role="tablist" aria-label="Filter testimonials by practice area">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                    active
                      ? "bg-gold text-primary"
                      : "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 text-sm text-primary-foreground/70" aria-live="polite">
            <span>
              Showing {filtered.length} of {testimonials.length} testimonial{testimonials.length === 1 ? "" : "s"}
              {activeCategory !== "All" && <span className="ml-1">in <span className="text-gold">{activeCategory}</span></span>}
            </span>
            {(searchQuery || activeCategory !== "All") && (
              <button
                type="button"
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="underline text-gold hover:text-gold/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${searchQuery}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {filtered.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="bg-primary-foreground/5 border-primary-foreground/10 h-full hover:border-gold/30 transition-colors">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <Quote className="text-gold shrink-0" size={28} />
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold/15 text-gold border border-gold/30">
                        {t.category}
                      </span>
                    </div>
                    <p className="text-primary-foreground/90 font-sans leading-relaxed mb-6 italic">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-1 mb-3" aria-label={`Rated ${t.stars} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          size={16}
                          className={j < t.stars ? "fill-gold text-gold" : "text-primary-foreground/30"}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="font-serif font-semibold text-primary-foreground">
                      {t.name}
                    </p>
                    <p className="text-sm text-gold font-sans">{t.role}</p>
                    {t.city && (
                      <p className="flex items-center gap-1 text-xs text-primary-foreground/70 font-sans mt-1">
                        <MapPin size={12} aria-hidden="true" />
                        {t.city}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-12 border border-dashed border-primary-foreground/20 rounded-lg max-w-2xl mx-auto">
            <p className="font-serif text-xl mb-2">No testimonials match your filters</p>
            <p className="text-sm text-primary-foreground/70 mb-4">Try a different practice area or search term.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="underline text-gold hover:text-gold/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Submit your story CTA */}
        <div className="mt-16 max-w-2xl mx-auto text-center">
          <Card className="bg-primary-foreground/5 border-gold/20">
            <CardContent className="p-8 md:p-10">
              <h3 className="font-serif text-2xl font-bold mb-3">
                Share Your Experience
              </h3>
              <p className="text-primary-foreground/80 font-sans mb-6">
                Have you worked with AFRCAR Advocates? We would love to hear your story. Submit a review and help others discover the right legal partner.
              </p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gold text-primary font-sans font-semibold hover:brightness-110 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <Send size={18} aria-hidden="true" /> Submit Your Story
              </button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Submission modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="testimonial-form-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) clearForm();
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-background text-foreground p-6 md:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={clearForm}
                aria-label="Close testimonial form"
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={20} aria-hidden="true" />
              </button>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-gold" size={28} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2">Thank You</h3>
                  <p className="text-muted-foreground font-sans mb-6">
                    Your email client should open with your story ready to send. We appreciate you taking the time to share your experience.
                  </p>
                  <button
                    type="button"
                    onClick={clearForm}
                    className="px-6 py-2.5 rounded-md bg-gold text-primary font-sans font-semibold hover:brightness-110 transition"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <h3 id="testimonial-form-title" className="font-serif text-2xl font-bold mb-1">
                    Submit Your Story
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans mb-6">
                    Tell us about your experience with AFRCAR Advocates.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {/* Honeypot field — hidden from humans */}
                    <div className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="testimonial-website">Website</label>
                      <input
                        id="testimonial-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="testimonial-name" className="block text-sm font-medium mb-1.5">
                        Full Name
                      </label>
                      <Input
                        id="testimonial-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="bg-muted/50"
                      />
                      {errors.name && (
                        <p id="name-error" className="text-red-500 text-xs mt-1.5">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="testimonial-email" className="block text-sm font-medium mb-1.5">
                        Email Address
                      </label>
                      <Input
                        id="testimonial-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className="bg-muted/50"
                      />
                      {errors.email && (
                        <p id="email-error" className="text-red-500 text-xs mt-1.5">{errors.email}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="testimonial-role" className="block text-sm font-medium mb-1.5">
                          Role / Company
                        </label>
                        <Input
                          id="testimonial-role"
                          type="text"
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          placeholder="e.g. Managing Director, Acme Ltd"
                          aria-invalid={!!errors.role}
                          aria-describedby={errors.role ? "role-error" : undefined}
                          className="bg-muted/50"
                        />
                        {errors.role && (
                          <p id="role-error" className="text-red-500 text-xs mt-1.5">{errors.role}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="testimonial-city" className="block text-sm font-medium mb-1.5">
                          City <span className="text-muted-foreground font-normal">(optional)</span>
                        </label>
                        <Input
                          id="testimonial-city"
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. Dar es Salaam"
                          aria-invalid={!!errors.city}
                          aria-describedby={errors.city ? "city-error" : undefined}
                          className="bg-muted/50"
                        />
                        {errors.city && (
                          <p id="city-error" className="text-red-500 text-xs mt-1.5">{errors.city}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="testimonial-category" className="block text-sm font-medium mb-1.5">
                          Practice Area
                        </label>
                        <select
                          id="testimonial-category"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="h-10 w-full rounded-md border border-input bg-muted/50 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {categories.filter((c) => c !== "All").map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="testimonial-rating" className="block text-sm font-medium mb-1.5">
                          Rating
                        </label>
                        <select
                          id="testimonial-rating"
                          value={formData.rating}
                          onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                          className="h-10 w-full rounded-md border border-input bg-muted/50 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {[5, 4, 3, 2, 1].map((r) => (
                            <option key={r} value={r}>{r} out of 5</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="testimonial-story" className="block text-sm font-medium mb-1.5">
                        Your Story
                      </label>
                      <textarea
                        id="testimonial-story"
                        value={formData.story}
                        onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                        placeholder="Share your experience working with AFRCAR Advocates..."
                        rows={4}
                        maxLength={1000}
                        aria-invalid={!!errors.story}
                        aria-describedby={errors.story ? "story-error" : "story-hint"}
                        className="w-full rounded-md border border-input bg-muted/50 px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      />
                      <div className="flex justify-between mt-1.5">
                        {errors.story ? (
                          <p id="story-error" className="text-red-500 text-xs">{errors.story}</p>
                        ) : (
                          <span id="story-hint" className="text-xs text-muted-foreground">
                            {formData.story.length}/1,000 characters
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="testimonial-captcha" className="block text-sm font-medium mb-1.5">
                        Spam check: what is {challenge.a} + {challenge.b}?
                      </label>
                      <Input
                        id="testimonial-captcha"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        placeholder="Enter the answer"
                        aria-invalid={!!errors.captcha}
                        aria-describedby={errors.captcha ? "captcha-error" : undefined}
                        className="bg-muted/50"
                      />
                      {errors.captcha && (
                        <p id="captcha-error" role="alert" className="text-red-500 text-xs mt-1.5">{errors.captcha}</p>
                      )}
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        id="testimonial-consent"
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? "consent-error" : "consent-description"}
                        className="mt-1 h-4 w-4 shrink-0 rounded border border-input bg-muted/50 text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      />
                      <div className="text-sm">
                        <label htmlFor="testimonial-consent" className="font-medium">
                          I confirm I have permission to share this review
                        </label>
                        <p id="consent-description" className="text-muted-foreground">
                          I am the reviewer or have their permission, and the information I have provided is accurate.
                        </p>
                        <p className="text-xs text-muted-foreground mt-1.5">
                          Privacy notice: your review may be displayed on our website and marketing materials. We will not share your email address or sell your personal data to third parties.
                        </p>
                        {errors.consent && (
                          <p id="consent-error" role="alert" className="text-red-500 text-xs mt-1.5">{errors.consent}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={attempts >= 5}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-gold text-primary font-sans font-semibold hover:brightness-110 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      <Send size={18} aria-hidden="true" /> Submit Review
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TestimonialsSection;
