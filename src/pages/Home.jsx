import Hero from '../sections/Hero.jsx';
import Estimator from '../sections/Estimator.jsx';
import HowItWorks from '../sections/HowItWorks.jsx';
import Process from '../sections/Process.jsx';
import Bring from '../sections/Bring.jsx';
import Faq from '../sections/Faq.jsx';
import AppPreview from '../components/AppPreview.jsx';
import Stores from '../components/Stores.jsx';

/* One order for every screen size; each section rearranges itself on phones. */
export default function Home() {
  return (
    <>
      <Hero />
      <Estimator />
      <HowItWorks />
      <Process />
      <Bring />
      <AppPreview />
      <Stores />
      <Faq />
    </>
  );
}
