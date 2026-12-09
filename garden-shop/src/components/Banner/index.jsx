import { Link } from 'react-router-dom';
import Button from '../Button';
import styles from './styles.module.css';

// Фото из макета: положите его в src/assets/banner.jpg и добавьте в
// styles.module.css: background-image: linear-gradient(...), url('../../assets/banner.jpg')
export default function Banner() {
  return (
    <section className={styles.banner}>
      <div className="container">
        <h1>Amazing Discounts<br />on Garden Products!</h1>
        <Link to="/sales"><Button>Check out</Button></Link>
      </div>
    </section>
  );
}
