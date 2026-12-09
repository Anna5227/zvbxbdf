import { Link } from 'react-router-dom';
import { imgUrl } from '../../api';
import styles from './styles.module.css';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <img src={imgUrl(category.image)} alt={category.title} />
      <span>{category.title}</span>
    </Link>
  );
}
