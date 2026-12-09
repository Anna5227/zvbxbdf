import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { imgUrl } from '../../api';
import { increment, decrement, removeFromCart } from '../../store/slices/cartSlice';
import { finalPrice, discountPercent, money } from '../../utils/price';
import Counter from '../Counter';
import styles from './styles.module.css';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  return (
    <div className={styles.item}>
      <img src={imgUrl(item.image)} alt={item.title} />
      <div className={styles.info}>
        <Link to={`/products/${item.id}`} className={styles.title}>{item.title}</Link>
        <div className={styles.row}>
          <Counter value={item.count} onInc={() => dispatch(increment(item.id))} onDec={() => dispatch(decrement(item.id))} />
          <strong>{money(finalPrice(item) * item.count)}</strong>
          {discountPercent(item) > 0 && <s>{money(item.price * item.count)}</s>}
        </div>
      </div>
      <button className={styles.remove} onClick={() => dispatch(removeFromCart(item.id))} aria-label="Remove">×</button>
    </div>
  );
}
