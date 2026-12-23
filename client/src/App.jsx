import { Suspense, lazy, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import FloatingActions from './components/FloatingActions';
import AIChatAssistant from './components/AIChatAssistant';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Work = lazy(() => import('./pages/Work'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Insights = lazy(() => import('./pages/Insights'));
const InsightDetail = lazy(() => import('./pages/InsightDetail'));
const About = lazy(() => import('./pages/About'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-brand-500 dark:border-white/10 dark:border-t-brand-400" />
        <span className="text-sm text-ink-400">Loading…</span>
      </div>
    </div>
  );
}

function BrandLoadingScreen({ onComplete }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timeout = window.setTimeout(onComplete, reduceMotion ? 450 : 1350);
    return () => window.clearTimeout(timeout);
  }, [onComplete, reduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduceMotion ? 0.15 : 0.35 } }}
      role="status"
      aria-label="Loading DevTech Solutions"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
    >
      <div className="flex flex-col items-center px-6 text-center">
        <motion.span
          initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <span className="absolute inset-0 rounded-full bg-brand-500/20 blur-2xl" />
          <Sparkles
            size={42}
            strokeWidth={1.6}
            className="relative text-brand-300"
            aria-hidden="true"
          />
        </motion.span>
        <motion.img
          src="/devtech-logo-dark.png"
          alt="DevTech Solutions"
          width={635}
          height={776}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.15, duration: reduceMotion ? 0 : 0.5 }}
          className="mt-5 h-20 w-auto object-contain sm:h-24"
        />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-ink-400">
          Build. Automate. Scale.
        </p>
        <div className="mt-7 h-1 w-36 overflow-hidden rounded-full bg-white/10">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduceMotion ? 0.1 : 1.05, ease: 'easeInOut' }}
            className="block h-full origin-left rounded-full bg-brand-gradient"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  const [showBrandLoader, setShowBrandLoader] = useState(true);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />

      <main>
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/work" element={<Work />} />
                <Route path="/work/:slug" element={<ProjectDetail />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/insights/:slug" element={<InsightDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
      <FloatingActions />
      <AIChatAssistant />
      <AnimatePresence>
        {showBrandLoader && (
          <BrandLoadingScreen onComplete={() => setShowBrandLoader(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
