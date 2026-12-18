import { useEffect, useRef } from 'react';
import { Icon, Scale, SectionHead } from '../components/ui.jsx';
import { useInView, useIsMobile } from '../hooks.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/HowItWorks.module.css';

const STEPS = [
  ['send', 'Request a Visit', 'Submit your contact details through the website or contact ART Gold on WhatsApp.'],
  ['scan', 'Confirm and Assess', 'ART Gold confirms the visit details through WhatsApp. During the visit, the gold is inspected and assessed.'],
  ['check-circle', 'Review Your Offer', 'Review the valuation after verification and decide whether to proceed with the transaction.'],
];

function Step({ index, className = '' }) {
  const [icon, title, text] = STEPS[index];
  return (
    <article className={`card ${styles.step} ${className}`}>
      <div className={styles.top}>
        <span className="tile tile-round">
          <Icon name={icon} size={22} />
        </span>
        <span className={styles.number}>0{index + 1}</span>
      </div>
      <h3><T>{title}</T></h3>
      <p><T>{text}</T></p>
    </article>
  );
}

export default function HowItWorks() {
  const t = useT();
  const isMobile = useIsMobile();
  const [stageRef, inView] = useInView();
  const trackRef = useRef(null);
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const railRef = useRef(null);

  useEffect(() => {
    if (!isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const track = trackRef.current;
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    if (!track || !pin || !viewport || !rail) return undefined;

    let startX = 0;
    let totalX = 0;
    let travel = 0;
    let stickTop = 0;
    let frame = 0;

    const syncTransform = () => {
      frame = 0;
      if (!travel || !totalX) {
        rail.style.transform = '';
        return;
      }
      const raw = Math.min(1, Math.max(0, (stickTop - track.getBoundingClientRect().top) / travel));
      const progress = Math.min(1, raw / 0.92);
      rail.style.transform = `translate3d(${startX - progress * totalX}px, 0, 0)`;
    };

    const updateLayout = () => {
      startX = viewport.clientWidth;
      const endX = Math.min(0, viewport.clientWidth - rail.scrollWidth);
      totalX = Math.max(0, startX - endX);
      travel = Math.round(totalX * 0.95);
      track.style.height = travel ? `${pin.offsetHeight + travel}px` : '';
      stickTop = parseFloat(getComputedStyle(pin).top) || 0;
      syncTransform();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(syncTransform);
    };

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(pin);
    observer.observe(viewport);
    observer.observe(rail);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateLayout);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateLayout);
      if (frame) cancelAnimationFrame(frame);
      track.style.height = '';
      rail.style.transform = '';
    };
  }, [isMobile]);

  const content = (
    <>
      <Step index={0} className={styles.step1} />
      <Step index={1} className={styles.step2} />
      <div className={styles.person}>
        <img src={asset('how-person.webp')} alt={t('ART Gold advisor')} />
      </div>
      <Step index={2} className={styles.step3} />
    </>
  );
  return (
    <section className={styles.how} id="how">
      {isMobile ? (
        <div ref={trackRef} className={styles.track}>
          <div ref={pinRef} className={styles.pin}>
            <SectionHead eyebrow="How it works" title="Selling Gold, Made Simple.">
              Get the true value of your gold, tested in front of you and paid on the spot.
            </SectionHead>
            <div ref={stageRef} className={inView ? undefined : 'await-view'}>
              {/* Phones: section stays sticky while the cards enter from the right across the photo */}
              <div className={styles.stack}>
                <div className={styles.person}>
                  <img src={asset('how-person.webp')} alt={t('ART Gold advisor')} />
                </div>
                <div ref={viewportRef} className={styles.viewport}>
                  <div ref={railRef} className={styles.rail}>
                    <Step index={0} className={styles.step1} />
                    <Step index={1} className={styles.step2} />
                    <Step index={2} className={styles.step3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <SectionHead eyebrow="How it works" title="Selling Gold, Made Simple.">
            Get the true value of your gold, tested in front of you and paid on the spot.
          </SectionHead>
          <div ref={stageRef} className={inView ? undefined : 'await-view'}>
            <Scale width={840} height={576}>{content}</Scale>
          </div>
        </>
      )}
    </section>
  );
}
