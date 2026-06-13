import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index.tsx";
import NewsList from "./pages/NewsList.tsx";
import NewsDetail from "./pages/NewsDetail.tsx";
import NotFound from "./pages/NotFound.tsx";
import AdminLogin from "./pages/admin/AdminLogin.tsx";
import AdminLayout from "./pages/admin/AdminLayout.tsx";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import AdminProjects from "./pages/admin/AdminProjects.tsx";
import AdminProjectEdit from "./pages/admin/AdminProjectEdit.tsx";
import AdminNews from "./pages/admin/AdminNews.tsx";
import AdminNewsEdit from "./pages/admin/AdminNewsEdit.tsx";
import AdminSettings from "./pages/admin/AdminSettings.tsx";
import AdminTexts from "./pages/admin/AdminTexts.tsx";
import AdminServices from "./pages/admin/AdminServices.tsx";
import AdminServiceEdit from "./pages/admin/AdminServiceEdit.tsx";
import AdminStats from "./pages/admin/AdminStats.tsx";
import AdminStatEdit from "./pages/admin/AdminStatEdit.tsx";
import AdminApplications from "./pages/admin/AdminApplications.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/news" element={<NewsList />} />
              <Route path="/news/:id" element={<NewsDetail />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="services/new" element={<AdminServiceEdit />} />
                <Route path="services/:id" element={<AdminServiceEdit />} />
                <Route path="stats" element={<AdminStats />} />
                <Route path="stats/new" element={<AdminStatEdit />} />
                <Route path="stats/:id" element={<AdminStatEdit />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="projects/new" element={<AdminProjectEdit />} />
                <Route path="projects/:id" element={<AdminProjectEdit />} />
                <Route path="news" element={<AdminNews />} />
                <Route path="news/new" element={<AdminNewsEdit />} />
                <Route path="news/:id" element={<AdminNewsEdit />} />
                <Route path="applications" element={<AdminApplications />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="texts" element={<AdminTexts />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
