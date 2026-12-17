import Hero from '../sections/Hero.jsx';
import Services from '../sections/Services.jsx';
import Estimator from '../sections/Estimator.jsx';
import HowItWorks from '../sections/HowItWorks.jsx';
import Process from '../sections/Process.jsx';
import Bring from '../sections/Bring.jsx';
import Pledged from '../sections/Pledged.jsx';
import Faq from '../sections/Faq.jsx';
import AppPreview from '../components/AppPreview.jsx';
import PurityGuide from '../components/PurityGuide.jsx';
import QuickCard from '../components/QuickCard.jsx';
import Stores from '../components/Stores.jsx';
import { useIsMobile } from '../hooks.js';
import styles from '../styles/pages/Home.module.css';

export default function Home() {
  const isMobile = useIsMobile();
  return (
    <div className={styles.page}>
      <Hero />
      {isMobile && <QuickCard />}
      {isMobile && <Services />}
      <Estimator />
      <HowItWorks />
      <Process />
      {!isMobile && <Bring />}
      <AppPreview />
      {isMobile && (
        <>
          <PurityGuide />
          <Pledged />
          <Bring />
        </>
      )}
      <Stores />
      <Faq />
    </div>
  );
}
