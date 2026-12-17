import { SectionHead } from './ui.jsx';
import { T } from '../i18n/index.jsx';
import styles from '../styles/components/PurityGuide.module.css';

const ROWS = [
  ['24K', '99.9%', '999', '9.99 g'],
  ['22K', '91.6%', '916', '9.16 g'],
  ['18K', '75.0%', '750', '7.50 g'],
  ['14K', '58.5%', '585', '5.85 g'],
];

export default function PurityGuide() {
  return (
    <section className={styles.purity}>
      <SectionHead eyebrow="Purity guide" title="Know your gold purity">
        Karat, purity and hallmark at a glance. Values shown are standard figures for pure gold content.
      </SectionHead>
      <table>
        <thead>
          <tr><th><T>Karat</T></th><th><T>Purity</T></th><th><T>Hallmark</T></th><th><T>Pure gold per 10 g</T></th></tr>
        </thead>
        <tbody>
          {ROWS.map(([karat, ...cells]) => (
            <tr key={karat}>
              <th scope="row">{karat}</th>
              {cells.map((cell) => <td key={cell}><T>{cell}</T></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}><T>No hallmark or bill? We test and value it the same way.</T></p>
    </section>
  );
}
