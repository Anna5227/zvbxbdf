import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import styles from './styles.module.css';

export default function NotFoundPage() {
  return (
    <section className={`container ${styles.page}`}>
      <div className={styles.code}>4<span>🌵</span>4</div>
      <h1>Page Not Found</h1>
      <p>We're sorry, the page you requested could not be found. Please go back to the homepage.</p>
      <Link to="/"><Button>Go Home</Button></Link>
    </section>
  );
}
