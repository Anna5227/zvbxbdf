import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import logo from '../../assets/logo.svg';
import bag from '../../assets/bag.svg';
import styles from './styles.module.css';

const links = [
  ['/', 'Main Page'],
  ['/categories', 'Categories'],
  ['/products', 'All products'],
  ['/sales', 'All sales'],
];

export default function Header() {
  const count = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.count, 0));
  return (
    <header className={`container ${styles.header}`}>
      <Link to="/"><img src={logo} alt="Garden shop" /></Link>
      <nav className={styles.nav}>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? styles.active : '')}>
            {label}
          </NavLink>
        ))}
      </nav>
      <Link to="/cart" className={styles.cart} aria-label="Cart">
        <img src={bag} alt="" />
        {count > 0 && <span className={styles.badge}>{count}</span>}
      </Link>
    </header>
  );
}
