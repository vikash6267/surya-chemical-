import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import IntroLoader from './components/IntroLoader';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const UpdatesPage = lazy(() => import('./pages/UpdatesPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const CareerPage = lazy(() => import('./pages/CareerPage'));
const SciencePage = lazy(() => import('./pages/SciencePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

function ScrollAndRevealHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const reveals = document.querySelectorAll(
      '.reveal, .saf-proj-card, .b2b-card, .saf-about-grid, .saf-b2b-stat, .home-inquiry-shell'
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, hash]);

  return null;
}

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(ratio * 100);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div className="unilever-scroll-progress" aria-hidden="true">
      <div className="unilever-scroll-progress-bar" style={{ width: `${progress}%` }} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
        <IntroLoader />
        <ScrollProgressBar />
        <ScrollAndRevealHandler />
        <Navbar />
        <main id="top" className="page-transition">
          <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/updates" element={<UpdatesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/career" element={<CareerPage />} />
              <Route path="/science" element={<SciencePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <ChatWidget />
      </BrowserRouter>
    </StoreProvider>
  </MotionConfig>
  );
}
