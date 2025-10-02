import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import TeacherDashboard from "./pages/TeacherDashboard";
import RegistrationPage from "./pages/RegistrationPage";
import NotFound from "./pages/NotFound";
import Navbar from './components/Navbar';
import { EnhancedTeacherDashboard } from "./components/EnhancedTeacherDashboard";

const queryClient = new QueryClient();

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* Navbar visible on all pages */}
        <Navbar />

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
