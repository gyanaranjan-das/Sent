import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/feedback/ErrorBoundary.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Navbar } from './components/layout/Navbar.jsx';
import { TooltipProvider } from './components/ui/tooltip.jsx';
import { DashboardPage } from './modules/dashboard/DashboardPage.jsx';
import { LandingPage } from './modules/landing-page/LandingPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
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
    <div className="relative flex min-h-screen flex-col bg-[#09090b] text-zinc-100">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(14,165,233,0.14),transparent)]"
      />
      <Navbar health={health} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/workspace" element={<DashboardPage health={health} />} />
          <Route path="/dashboard" element={<DashboardPage health={health} />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#18181b',
            color: '#f4f4f5',
            border: '1px solid #27272a',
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
