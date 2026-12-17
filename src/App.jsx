import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StickyBar from './components/StickyBar.jsx';
import VisitModal from './components/VisitModal.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import HomeVisit from './pages/HomeVisit.jsx';

const VisitContext = createContext(() => {});
export const useRequestVisit = () => useContext(VisitContext);

export default function App() {
  const { pathname, hash } = useLocation();
  const [modalOpen, setModalOpen] = useState(false);

  // Same popup on every screen size. The mobile design's full page stays available at /home-visit through its links.
  const requestVisit = useCallback(() => setModalOpen(true), []);

  useEffect(() => {
    setModalOpen(false);
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <VisitContext.Provider value={requestVisit}>
      <Header />
      <main>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/home-visit" element={<HomeVisit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <StickyBar />
      {modalOpen && <VisitModal onClose={() => setModalOpen(false)} />}
    </VisitContext.Provider>
  );
}
