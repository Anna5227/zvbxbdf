import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sendSale } from '../../api';
import Button from '../Button';
import styles from './styles.module.css';

export default function SaleForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await sendSale(data);
      setSent(true);
      reset();
    } catch {
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <section className={`container ${styles.wrap}`}>
      <div className={styles.banner}>
        <h2>5% off on the first order</h2>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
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
          <Button variant={sent ? 'outline' : 'white'} disabled={sent || isSubmitting}>
            {sent ? 'Request Submitted' : 'Get a discount'}
          </Button>
        </form>
      </div>
    </section>
  );
}
