import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sendOrder } from '../../api';
import { money } from '../../utils/price';
import Button from '../Button';
import styles from './styles.module.css';

export default function OrderForm({ items, total, onPlaced }) {
  const [placed, setPlaced] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const count = items.reduce((s, i) => s + i.count, 0);

  const onSubmit = async (data) => {
    try {
      await sendOrder({ ...data, items: items.map(({ id, count: c }) => ({ id, count: c })) });
      setPlaced(true);
      onPlaced();
    } catch {
      alert('Could not place the order. Please try again.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Order details</h3>
      <p className={styles.count}>{count} items</p>
      <div className={styles.total}><span>Total</span><strong>{money(total)}</strong></div>
      <input placeholder="Name" {...register('name', { required: 'Enter your name' })} />
      {errors.name && <small>{errors.name.message}</small>}
      <input placeholder="Phone number" {...register('phone', {
        required: 'Enter your phone',
        pattern: { value: /^\+?[0-9\s()-]{7,18}$/, message: 'Invalid phone number' },
      })} />
      {errors.phone && <small>{errors.phone.message}</small>}
      <input placeholder="Email" {...register('email', {
        required: 'Enter your email',
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
      })} />
      {errors.email && <small>{errors.email.message}</small>}
      <Button disabled={placed || isSubmitting} variant={placed ? 'outline' : 'green'}>
        {placed ? 'The Order is Placed' : 'Order'}
      </Button>
    </form>
  );
}
