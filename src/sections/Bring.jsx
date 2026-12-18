import { Icon, Scale, SectionHead } from '../components/ui.jsx';
import { useInView, useIsMobile } from '../hooks.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/Bring.module.css';

/* icon, title, text, left, top, order (cards appear clockwise), start x, start y (from the centre photo) */
const ITEMS = [
  ['idcard', 'Government ID', 'Aadhaar, PAN, Voter ID or Passport', 44, 0, 0, 244, 120],
  ['goldbars', 'Your gold or silver', 'Any condition of Gold, Silver or Pledged Gold', 612, 0, 1, -239, 120],
  ['bank', 'Bank details', 'Carry bank details if you prefer a bank transfer', 0, 141, 5, 281, 0],
  ['invoice', 'Original bill (optional)', 'Original Purchase Bill of Gold or Silver, if you have it', 662, 141, 2, -281, 0],
  ['doc', 'Pledge receipt', 'Bring only for releasing pledged gold', 44, 282, 4, 244, -120],
  ['phone-smart', 'Your phone', 'For OTP verifications and other payment alerts', 612, 282, 3, -239, -120],
];

export default function Bring() {
  const t = useT();
  const isMobile = useIsMobile();
  const [stageRef, inView] = useInView();
  const content = (
    <>
      {ITEMS.map(([icon, title, text, left, top, order, fromX, fromY]) => (
        <article key={title} className={`card ${styles.card}`} style={isMobile ? undefined : { left, top, '--order': order, '--from': `${fromX}px ${fromY}px` }}>
          <span className="tile tile-tint tile-sm">
            <Icon name={icon} size={18} />
          </span>
          <div>
            <h3><T>{title}</T></h3>
            <p><T>{text}</T></p>
          </div>
        </article>
      ))}
      {/* drawn last: the photo overlaps the cards in the design */}
      <div className={styles.circle}>
        <img className={styles.ellipse} src={asset('bring-ellipse.svg')} alt="" />
        <img className={styles.person} src={asset('bring-person.webp')} alt={t('ART Gold advisor')} />
      </div>
    </>
  );
  return (
    <section className={styles.bring}>
      <SectionHead eyebrow="Before you visit" title="What to bring with you">
        A few simple documents are all you need to sell your gold with us.
      </SectionHead>
      <div ref={stageRef} className={inView ? undefined : 'await-view'}>
        {/* Phones: the photo on top, then the same six cards in a list */}
        {isMobile ? <div className={styles.stack}>{content}</div> : <Scale width={957} height={392}>{content}</Scale>}
      </div>
    </section>
  );
}
