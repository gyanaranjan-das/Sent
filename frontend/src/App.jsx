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
import { NotFoundPage } from './pages/NotFoundPage.jsx';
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
    <div className="relative flex min-h-screen flex-col bg-[#0B1020] text-[#F5F7FC]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(25,91,220,0.18),transparent)]"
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#151D30',
            color: '#F5F7FC',
            border: '1px solid #29364F',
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
