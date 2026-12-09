import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { imgUrl } from '../../api';
import { addToCart } from '../../store/slices/cartSlice';
import { finalPrice, discountPercent, money } from '../../utils/price';
import Button from '../Button';
import styles from './styles.module.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const added = useSelector((s) => s.cart.items.some((i) => i.id === product.id));
  const percent = discountPercent(product);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Link to={`/products/${product.id}`}>
          <img src={imgUrl(product.image)} alt={product.title} />
        </Link>
        {percent > 0 && <span className={styles.badge}>-{percent}%</span>}
        <Button
          variant={added ? 'outline' : 'green'}
          className={`${styles.add} ${added ? styles.visible : ''}`}
          onClick={() => dispatch(addToCart({ product }))}
        >
          {added ? 'Added' : 'Add to cart'}
        </Button>
      </div>
      <Link to={`/products/${product.id}`} className={styles.title}>{product.title}</Link>
      <div className={styles.prices}>
        <strong>{money(finalPrice(product))}</strong>
        {percent > 0 && <s>{money(product.price)}</s>}
      </div>
    </article>
  );
}
