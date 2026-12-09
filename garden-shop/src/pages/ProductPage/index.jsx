import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { imgUrl } from '../../api';
import { addToCart } from '../../store/slices/cartSlice';
import { finalPrice, discountPercent, money } from '../../utils/price';
import Counter from '../../components/Counter';
import Button from '../../components/Button';
import NotFoundPage from '../NotFoundPage';
import styles from './styles.module.css';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [count, setCount] = useState(1);
  const products = useSelector((s) => s.catalog.products);
  const product = products.find((p) => String(p.id) === id);

  if (!products.length) return <p className="container page-title">Loading…</p>;
  if (!product) return <NotFoundPage />;
  const percent = discountPercent(product);

  return (
    <section className={`container ${styles.page}`}>
      <img className={styles.image} src={imgUrl(product.image)} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <div className={styles.prices}>
          <strong>{money(finalPrice(product))}</strong>
          {percent > 0 && <s>{money(product.price)}</s>}
          {percent > 0 && <span className={styles.badge}>-{percent}%</span>}
        </div>
        <div className={styles.actions}>
          <Counter value={count} onInc={() => setCount(count + 1)} onDec={() => setCount(Math.max(1, count - 1))} />
          <Button className={styles.add} onClick={() => dispatch(addToCart({ product, count }))}>Add to cart</Button>
        </div>
        <h3>Description</h3>
        <p className={styles.description}>{product.description}</p>
      </div>
    </section>
  );
}
