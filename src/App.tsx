import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import AnnouncementNotification from "./components/AnnouncementNotification";
import Index from "./pages/Index";
import Products from "./pages/Products";
import About from "./pages/About";
import Announcement from "./pages/Announcement";
import Evidence from "./pages/Evidence";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AnnouncementNotification />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/rinsegard" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/patent" element={<About />} />
          <Route path="/stories" element={<Announcement />} />
          <Route path="/stories/announcement" element={<Announcement />} />
          {/* Common misspellings of the announcement address land on the real page */}
          <Route path="/stories/annoucement" element={<Navigate to="/stories/announcement" replace />} />
          <Route path="/stories/annoucements" element={<Navigate to="/stories/announcement" replace />} />
          <Route path="/stories/announcements" element={<Navigate to="/stories/announcement" replace />} />
          <Route path="/stories/announce" element={<Navigate to="/stories/announcement" replace />} />
          <Route path="/evidence" element={<Evidence />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
