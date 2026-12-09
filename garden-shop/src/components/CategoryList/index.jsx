import CategoryCard from '../CategoryCard';
import styles from './styles.module.css';

export default function CategoryList({ categories }) {
  return (
    <div className={styles.list}>
      {categories.map((c) => <CategoryCard key={c.id} category={c} />)}
    </div>
  );
}
