import styles from './styles.module.css';

export default function Modal({ title, children, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()} role="dialog">
        <button className={styles.close} onClick={onClose} aria-label="Close">×</button>
        <h3>{title}</h3>
        <div className={styles.text}>{children}</div>
      </div>
    </div>
  );
}
