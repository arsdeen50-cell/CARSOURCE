import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LuxuryCars from "./pages/LuxuryCars";
import TrendingCars from "./pages/TrendingCars";
import TechnicalMastery from "./pages/TechnicalMastery";
import SpatialIdentity from "./pages/SpatialIdentity";
import NewModels from "./pages/NewModels";
import ClientReviews from "./pages/ClientReviews";
import Priority from "./pages/Priority";
import CustomerDetails from "./pages/CustomerDetails";
import BookingUpdate from "./pages/BookingUpdate";
import ContactDetails from "./pages/ContactDetails";
import Services from "./pages/Services";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/luxury-cars" element={<LuxuryCars />} />
          <Route path="/trending" element={<TrendingCars />} />
          <Route path="/technical" element={<TechnicalMastery />} />
          <Route path="/spatial" element={<SpatialIdentity />} />
          <Route path="/new-models" element={<NewModels />} />
          <Route path="/reviews" element={<ClientReviews />} />
          <Route path="/priority" element={<Priority />} />
          <Route path="/customers" element={<CustomerDetails />} />
          <Route path="/bookings" element={<BookingUpdate />} />
          <Route path="/contacts" element={<ContactDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
