import { useEffect, useRef } from 'react';
import { Icon } from './ui.jsx';
import { useExit, useScrollLock } from '../hooks.js';
import { useT } from '../i18n/index.jsx';
import styles from '../styles/components/Dialog.module.css';

/* Shared popup: slides up from the bottom and slides back down when closed with the X, Esc or a tap outside.
   While it is open the page behind cannot be clicked, focused or scrolled. */
export default function Dialog({ label, className = '', closeClassName = '', onClose, children }) {
  const t = useT();
  const ref = useRef(null);
  const opener = useRef(null);
  const pressedOutside = useRef(false);
  const [closing, close] = useExit(onClose);
  useScrollLock(true);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
    }
    return () => opener.current?.focus({ preventScroll: true });
  }, []);

  const isOutside = (event) => {
    if (event.target !== ref.current) return false;
    const box = ref.current.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  };

  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${closing ? styles.closing : ''} ${className}`}
      aria-label={t(label)}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      // Both the press and the release must be outside, so selecting text and letting go outside does not close it.
      onPointerDown={(event) => { pressedOutside.current = isOutside(event); }}
      onClick={(event) => pressedOutside.current && isOutside(event) && close()}
    >
      <div className={styles.content}>
        {children}
        <button type="button" className={`${styles.close} ${closeClassName}`} onClick={close} aria-label={t('Close')}>
          <Icon name="close" size={32} />
        </button>
      </div>
    </dialog>
  );
}
