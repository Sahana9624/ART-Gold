import { useEffect, useState } from 'react';
import { Button, Icon, SectionHead } from '../components/ui.jsx';
import Field, { weightProps } from '../components/Field.jsx';
import { useRequestVisit } from '../App.jsx';
import { useIsMobile } from '../hooks.js';
import { fetchRate } from '../rates.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/Estimator.module.css';

const PURITIES = { '24K': 24, '22K': 22, '21K': 21, '18K': 18, '14K': 14, 'Not Sure': null };
const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

export default function Estimator() {
  const t = useT();
  const requestVisit = useRequestVisit();
  const isMobile = useIsMobile();
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState('22K');
  const [rate, setRate] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchRate()
      .then((result) => (result ? setRate(result) : setFailed(true)))
      .catch(() => setFailed(true));
  }, []);

  const karat = PURITIES[purity];
  const perGram = rate && karat ? (rate.rate24k * karat) / 24 : null;
  const value = perGram && Number(weight) > 0 ? perGram * Number(weight) : null;
  const choices = Object.keys(PURITIES).filter((item) => isMobile || item !== '21K');

  const reference = [
    ['Rate per gram', perGram ? `₹ ${rupees.format(perGram)}` : 'From the rate API'],
    ['Source', rate?.source ?? 'Shown with the rate'],
    ['Last updated', rate?.updatedAt ?? 'Shown with the rate'],
  ];
  const summary = [
    ['Weight', Number(weight) > 0 ? t('{weight} g', { weight }) : t('{weight} g (sample)', { weight: 10 })],
    ['Purity', weight ? purity : t('{purity} (sample)', { purity })],
    ['Reference rate', perGram ? t('{price}/g', { price: `₹ ${rupees.format(perGram)}` }) : 'From rate API'],
    ['Last updated', rate?.updatedAt ?? 'From rate API'],
  ];

  return (
    <section className={styles.estimator} id="estimator">
      <SectionHead eyebrow="Gold rate estimator" title={<><T>{'Know Your '}</T><b><T>Gold&apos;s Estimated Value.</T></b></>}>
        Enter the weight and purity of your gold to view an approximate value based on the available reference rate.
      </SectionHead>
      <img className={styles.person} src={asset('estimator-person.webp')} alt={t('ART Gold advisor pointing to the estimator')} />
      <div className={styles.grid}>
        <div className={`card ${styles.form}`}>
          <Field label="Weight (grams)" {...weightProps} placeholder="e.g. 10.5" helper="Enter the weight in grams. Decimals are allowed." value={weight} onChange={(event) => setWeight(event.target.value)} />
          <fieldset>
            <legend><T>Purity</T></legend>
            <div className="chips">
              {choices.map((item) => (
                <button key={item} type="button" className="chip" aria-pressed={purity === item} onClick={() => setPurity(item)}>
                  <T>{item}</T>
                </button>
              ))}
            </div>
          </fieldset>
          <div className={styles.reference}>
            <p className="eyebrow"><T>Reference gold rate</T></p>
            {reference.map(([label, text]) => (
              <p key={label} className={styles.row}><span><T>{label}</T></span><strong><T>{text}</T></strong></p>
            ))}
          </div>
        </div>
        <div className={styles.result} aria-live="polite">
          <p className="eyebrow"><T>Estimated Gold Value</T></p>
          <p className={styles.value}>₹ {value ? rupees.format(value) : '0,00,000'}</p>
          {summary.map(([label, text]) => (
            <p key={label} className={styles.row}><span><T>{label}</T></span><strong><T>{text}</T></strong></p>
          ))}
          <Button icon="home-gold" className="btn-block" onClick={requestVisit}><T>Request a Home Visit</T></Button>
          <p className={styles.disclaimer}>
            <Icon name="info-gold" />
            <T>This is only an approximate estimate and not a final purchase offer. The exact value will be determined after ART Gold physically inspects, verifies and tests your gold. The final value may differ based on actual purity, net gold weight, applicable deductions and the confirmed purchase rate.</T>
          </p>
        </div>
      </div>
      {failed && (
        <div className={styles.error} role="status">
          <Icon name="info-red" />
          <div>
            <p className="eyebrow"><T>If the rate cannot be loaded</T></p>
            <p><T>Gold rates are temporarily unavailable. Please contact ART Gold for assistance.</T></p>
          </div>
        </div>
      )}
    </section>
  );
}
