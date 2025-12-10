import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import { Toaster } from "@/components/ui/toaster";
import AuthPage from "@/pages/AuthPage";
import DashboardPage from "@/pages/DashboardPage";
import AllGigsPage from "@/pages/AllGigsPage";
import GigDetailPage from "@/pages/GigDetailPage";
import MyApplicationsPage from "@/pages/MyApplicationsPage";
import ProfilePage from "@/pages/ProfilePage";
import InnerPointsPage from "@/pages/InnerPointsPage";

function App() {
  return (
    <AppProvider>
      <Suspense fallback={<p>Loading...</p>}>
        <>
          <Routes>
            <Route path="/" element={<AuthPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/gigs" element={<AllGigsPage />} />
            <Route path="/gigs/:id" element={<GigDetailPage />} />
            <Route path="/applications" element={<MyApplicationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/innerpoints" element={<InnerPointsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          <Toaster />
        </>
      </Suspense>
    </AppProvider>
  );
}

export default App;
