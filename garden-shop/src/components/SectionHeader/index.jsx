import { Link } from 'react-router-dom';
import styles from './styles.module.css';

export default function SectionHeader({ title, linkText, to }) {
  return (
    <div className={styles.header}>
      <h2>{title}</h2>
      <span className={styles.line} />
      {linkText && <Link to={to} className={styles.link}>{linkText}</Link>}
    </div>
  );
}
