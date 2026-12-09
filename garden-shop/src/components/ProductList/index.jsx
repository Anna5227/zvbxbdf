import ProductCard from '../ProductCard';
import styles from './styles.module.css';

export default function ProductList({ products }) {
  if (!products.length) return <p className={styles.empty}>No products found.</p>;
  return (
    <div className={styles.list}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
