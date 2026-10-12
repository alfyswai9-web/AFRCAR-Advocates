import Navbar from "@/components/Navbar";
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
