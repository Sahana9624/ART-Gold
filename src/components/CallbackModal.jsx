import Dialog from './Dialog.jsx';
import CallbackForm from './CallbackForm.jsx';
import styles from '../styles/components/CallbackModal.module.css';

export default function CallbackModal({ onClose }) {
  return (
    <Dialog label="Sell your gold today" className={styles.modal} closeClassName={styles.close} onClose={onClose}>
      <CallbackForm className={styles.form} />
    </Dialog>
  );
}
