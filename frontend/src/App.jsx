import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/feedback/ErrorBoundary.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Navbar } from './components/layout/Navbar.jsx';
import { TooltipProvider } from './components/ui/tooltip.jsx';
import { DashboardPage } from './modules/dashboard/DashboardPage.jsx';
import { LandingPage } from './modules/landing-page/LandingPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { AiInfoPage } from './pages/AiInfoPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { SitemapPage } from './pages/SitemapPage.jsx';
import { TopicalMapPage } from './pages/TopicalMapPage.jsx';
import { healthService } from './services/healthService.js';

function AppShell() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    let mounted = true;
    healthService
      .checkHealth()
      .then((res) => {
        if (mounted) setHealth(res.data);
      })
      .catch(() => {
        if (mounted) setHealth(null);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#3D4127] text-[#F7F9EE]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(212,222,149,0.22),transparent)]"
      />
      <Navbar health={health} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<Navigate to="/app/write" replace />} />
          <Route path="/app/:mode" element={<DashboardPage health={health} />} />
          <Route path="/workspace" element={<Navigate to="/app/write" replace />} />
          <Route path="/dashboard" element={<Navigate to="/app/write" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="/topical-map" element={<TopicalMapPage />} />
          <Route path="/ai-info" element={<AiInfoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#31351F',
            color: '#F7F9EE',
            border: '1px solid rgba(212,222,149,0.35)',
            fontSize: '13px',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <TooltipProvider delayDuration={250}>
          <AppShell />
        </TooltipProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
