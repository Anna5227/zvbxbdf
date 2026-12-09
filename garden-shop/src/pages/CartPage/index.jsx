import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../../store/slices/cartSlice';
import { finalPrice } from '../../utils/price';
import SectionHeader from '../../components/SectionHeader';
import CartItem from '../../components/CartItem';
import OrderForm from '../../components/OrderForm';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import styles from './styles.module.css';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const [placed, setPlaced] = useState(false);
  const total = items.reduce((sum, i) => sum + finalPrice(i) * i.count, 0);

  // После оформления корзину очищаем, когда закрывают окно
  const closeModal = () => { setPlaced(false); dispatch(clearCart()); };

  return (
    <section className="container">
      <SectionHeader title="Shopping cart" linkText="Back to the store" to="/products" />
      {items.length === 0 && !placed ? (
        <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <Link to="/products"><Button>Continue Shopping</Button></Link>
        </div>
      ) : (
        <div className={styles.grid}>
          <div className={styles.items}>{items.map((i) => <CartItem key={i.id} item={i} />)}</div>
          <OrderForm items={items} total={total} onPlaced={() => setPlaced(true)} />
        </div>
      )}
      {placed && (
        <Modal title="Congratulations!" onClose={closeModal}>
          <p>Your order has been successfully placed on the website.</p>
          <p>A manager will contact you shortly to confirm your order.</p>
        </Modal>
      )}
    </section>
  );
}
