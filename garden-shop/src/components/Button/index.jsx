import styles from './styles.module.css';

// variant: green | dark | outline | white
export default function Button({ variant = 'green', className = '', children, ...props }) {
  return (
    <button className={`${styles.btn} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
