import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AdminRoute } from "@/components/AdminRoute";
import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import Booking from "@/pages/Booking";
import Feedback from "@/pages/Feedback";
import Contact from "@/pages/Contact";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminReservations from "@/pages/admin/AdminReservations";
import AdminGallery from "@/pages/admin/AdminGallery";
import AdminSettings from "@/pages/admin/AdminSettings";
import NotFound from "@/pages/not-found";

function ProtectedAdminDashboard() {
  return <AdminRoute><AdminDashboard /></AdminRoute>;
}

function ProtectedAdminReservations() {
  return <AdminRoute><AdminReservations /></AdminRoute>;
}

function ProtectedAdminGallery() {
  return <AdminRoute><AdminGallery /></AdminRoute>;
}

function ProtectedAdminSettings() {
  return <AdminRoute><AdminSettings /></AdminRoute>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/booking" component={Booking} />
      <Route path="/feedback" component={Feedback} />
      <Route path="/contact" component={Contact} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={ProtectedAdminDashboard} />
      <Route path="/admin/reservations" component={ProtectedAdminReservations} />
      <Route path="/admin/gallery" component={ProtectedAdminGallery} />
      <Route path="/admin/settings" component={ProtectedAdminSettings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
