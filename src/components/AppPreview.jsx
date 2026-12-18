import { Icon, Scale } from './ui.jsx';
import { useInView, useIsMobile } from '../hooks.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/components/AppPreview.module.css';

const CHIPS = [
  ['Account registration', 265, 686],
  ['Gold selling requests', 294, 567],
  ['KYC workflow', 417, 432],
  ['Visit scheduling', 862, 432],
  ['Account registration', 956, 567],
  ['Notifications', 1016, 686],
];
const FEATURES = ['Account registration', 'Gold selling requests', 'KYC workflow', 'Visit scheduling', 'Request tracking', 'Notifications'];

function Intro() {
  return (
    <>
      <span className={styles.soon}><T>Coming Soon · Not yet available</T></span>
      <h2><T>A Smarter Gold Selling Experience Is Coming.</T></h2>
      <p><T>The ART Gold mobile experience is being planned to make gold selling requests and service updates more convenient.</T></p>
    </>
  );
}

function Person() {
  const t = useT();
  return (
    <div className={styles.person}>
      <img src={asset('app-person.webp')} alt={t('ART Gold advisor holding the planned mobile app')} />
    </div>
  );
}

/* Inline rather than an <img> so the line can draw itself. */
const Arc = () => (
  <svg className={styles.arc} viewBox="0 0 744 450.375" fill="none" aria-hidden="true">
    <path pathLength="1" stroke="#C39A4A" strokeWidth="2.6" d="M9.40264 449.072C-2.0787 395.057 -1.34694 339.159 11.5444 285.462C24.4358 231.766 49.1611 181.628 83.9135 138.712C118.666 95.7965 162.568 61.1872 212.41 37.4135C262.253 13.6397 316.778 1.30201 372 1.30201C427.222 1.30201 481.747 13.6397 531.59 37.4135C581.432 61.1872 625.334 95.7965 660.086 138.712C694.839 181.628 719.564 231.766 732.456 285.462C745.347 339.159 746.079 395.057 734.597 449.072" />
  </svg>
);

/* Phones show the part of the Home canvas around the advisor and the arc: x 370-1070, y 319-772. */
const PHONE_ART = { left: 370, top: 319, width: 700, height: 453 };

/* "orbit" is the Home layout; "features" is the About layout. */
export default function AppPreview({ variant = 'orbit' }) {
  const isMobile = useIsMobile();
  const [stageRef, inView] = useInView();

  if (variant === 'orbit') {
    const art = (
      <>
        <img className={styles.glow} src={asset('glow.svg')} alt="" />
        <Arc />
      </>
    );
    const chip = (label, order, style) => (
      <span key={label + order} className={styles.chip} style={{ ...style, '--order': order }}>
        <Icon name="check" size={16} />
        <T>{label}</T>
      </span>
    );
    return (
      <section ref={stageRef} className={`${styles.app} ${styles.orbit} ${inView ? '' : 'await-view'}`}>
        {isMobile ? (
          /* Phones: the text, then the labels (each once) as a row that wraps, then the advisor inside the arc */
          <>
            <div className={styles.orbitIntro}>
              <Intro />
            </div>
            <div className={styles.chips}>{[...new Set(CHIPS.map(([label]) => label))].map((label, order) => chip(label, order))}</div>
            <Scale width={PHONE_ART.width} height={PHONE_ART.height} className={styles.art}>
              <div className={styles.canvas} style={{ left: -PHONE_ART.left, top: -PHONE_ART.top }}>
                {art}
                <Person />
              </div>
            </Scale>
          </>
        ) : (
          <Scale width={1440} height={772}>
            {art}
            <div className={styles.orbitIntro}>
              <Intro />
            </div>
            <Person />
            {CHIPS.map(([label, left, top], order) => chip(label, order, { left, top }))}
          </Scale>
        )}
      </section>
    );
  }

  return (
    <section className={`${styles.app} ${styles.features}`}>
      <div className={styles.copy}>
        <Intro />
        <div className={styles.featuresCard}>
          <h3><T>Proposed features</T></h3>
          <p><T>These are proposed features, not confirmed live functionality. Until the app launches, request your visit on this website or on WhatsApp.</T></p>
          <ul>
            {FEATURES.map((feature) => (
              <li key={feature} className={styles.chip}>
                <Icon name="check" size={16} />
                <T>{feature}</T>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Person />
    </section>
  );
}
