import Navbar from "@/components/Navbar";
import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GlobalReachSection from "@/components/GlobalReachSection";
import ServicesSection from "@/components/ServicesSection";
import LegalMatchSection from "@/components/LegalMatchSection";
import SectorsSection from "@/components/SectorsSection";
import TeamSection from "@/components/TeamSection";
import TeamRolesSection from "@/components/TeamRolesSection";
import ContactSection from "@/components/ContactSection";
import AppointmentForm from "@/components/AppointmentForm";
import ResourcesSection from "@/components/ResourcesSection";
import LegalInsightsSection from "@/components/LegalInsightsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NewsDealsSection from "@/components/NewsDealsSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>AFRCAR Advocates | Law Firm in Dar es Salaam, Tanzania</title>
      <meta name="description" content="AFRCAR Advocates in Dar es Salaam, Tanzania: land disputes, corporate law, civil litigation and family law. Contact our lawyers to discuss your legal matter." />
      <link rel="canonical" href="https://afrcar-advocates.lovable.app/" />
      <meta property="og:title" content="AFRCAR Advocates | Law Firm in Dar es Salaam, Tanzania" />
      <meta property="og:description" content="AFRCAR Advocates in Dar es Salaam, Tanzania: land disputes, corporate law, civil litigation and family law. Contact our lawyers to discuss your legal matter." />
      <meta property="og:url" content="https://afrcar-advocates.lovable.app/" />
      <meta property="og:type" content="website" />
    </Helmet>
    <Navbar />
    <HeroSection />
    <AboutSection />
    <GlobalReachSection />
    <ServicesSection />
    <LegalMatchSection />
    <SectorsSection />
    <TeamSection />
    <TeamRolesSection />
    <ResourcesSection />
    <ResourcesSection articlesOnly />
      <LegalInsightsSection />
    <TestimonialsSection />
    <NewsDealsSection />
    <FaqSection />
    <ContactSection />
    <AppointmentForm />
    <Footer />
    <BackToTop />
    <WhatsAppButton />
  </div>
);

export default Index;
