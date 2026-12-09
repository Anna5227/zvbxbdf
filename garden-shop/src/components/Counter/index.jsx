import styles from './styles.module.css';

export default function Counter({ value, onInc, onDec }) {
  return (
    <div className={styles.counter}>
      <button type="button" onClick={onDec} aria-label="Decrease">−</button>
      <span>{value}</span>
      <button type="button" onClick={onInc} aria-label="Increase">+</button>
    </div>
  );
}
