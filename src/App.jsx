import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchModal from './components/SearchModal.jsx';
import StudyBagDrawer from './components/StudyBagDrawer.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import TopicPage from './pages/TopicPage.jsx';
import { StudyProvider } from './lib/store.jsx';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <StudyProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={basename}>
          <ScrollReset />
          <div className="flex min-h-dvh flex-col">
            <a
              href="#main"
              className="sr-only z-[80] rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1">
              <Routes>
                <Route path="/" element={<LibraryPage />} />
                <Route path="/topic/:slug" element={<TopicPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <SearchModal />
          <StudyBagDrawer />
        </BrowserRouter>
      </MotionConfig>
    </StudyProvider>
  );
}
