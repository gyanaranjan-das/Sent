import { lazy, Suspense, useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/feedback/ErrorBoundary.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Navbar } from './components/layout/Navbar.jsx';
import { TooltipProvider } from './components/ui/tooltip.jsx';
import { healthService } from './services/healthService.js';

const LandingPage = lazy(() =>
  import('./modules/landing-page/LandingPage.jsx').then((m) => ({ default: m.LandingPage }))
);
const DashboardPage = lazy(() =>
  import('./modules/dashboard/DashboardPage.jsx').then((m) => ({ default: m.DashboardPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.jsx').then((m) => ({ default: m.AboutPage }))
);
const SitemapPage = lazy(() =>
  import('./pages/SitemapPage.jsx').then((m) => ({ default: m.SitemapPage }))
);
const TopicalMapPage = lazy(() =>
  import('./pages/TopicalMapPage.jsx').then((m) => ({ default: m.TopicalMapPage }))
);
const AiInfoPage = lazy(() =>
  import('./pages/AiInfoPage.jsx').then((m) => ({ default: m.AiInfoPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 text-center text-xs text-[#94A3B8]">
      Loading...
    </div>
  );
}

function AppShell() {
  const [health, setHealth] = useState(null);
  const { pathname } = useLocation();
  const routeGroup = pathname.startsWith('/app') ? '/app' : pathname;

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
    <div className="flex min-h-screen flex-col bg-[#0E1116] text-[#F0F4F8]">
      <Navbar health={health} />
      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <div key={routeGroup} className="animate-page-enter">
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
        </Suspense>
      </div>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#161B22',
            color: '#F0F4F8',
            border: '1px solid #262D38',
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
