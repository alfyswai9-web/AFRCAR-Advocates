import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import SectorPage from "./pages/SectorPage.tsx";
import LawyerPage from "./pages/LawyerPage.tsx";
import TestimonialPage from "./pages/TestimonialPage.tsx";
import PracticeAreaPage from "./pages/PracticeAreaPage.tsx";
import CaseStudyPage from "./pages/CaseStudyPage.tsx";
import Admin from "./pages/Admin.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import ClientPortal from "./pages/ClientPortal.tsx";
import FirmPage from "./pages/FirmPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<FirmPage page="about" />} />
          <Route path="/services" element={<FirmPage page="services" />} />
          <Route path="/team" element={<FirmPage page="team" />} />
          <Route path="/faqs" element={<FirmPage page="faqs" />} />
          <Route path="/sectors/:slug" element={<SectorPage />} />
          <Route path="/team/:slug" element={<LawyerPage />} />
          <Route path="/testimonials/:slug" element={<TestimonialPage />} />
          <Route path="/practice-areas/:slug" element={<PracticeAreaPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/portal" element={<ClientPortal />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
