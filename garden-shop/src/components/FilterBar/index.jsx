import styles from './styles.module.css';

const sortOptions = [
  ['default', 'by default'],
  ['newest', 'newest'],
  ['high-low', 'price: high-low'],
  ['low-high', 'price: low-high'],
];

export default function FilterBar({ filters, onChange, hideDiscount }) {
  const set = (key) => (e) =>
    onChange({ ...filters, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  return (
    <div className={styles.bar}>
      <div className={styles.group}>
        <span>Price</span>
        <input type="number" min="0" placeholder="from" value={filters.from} onChange={set('from')} />
        <input type="number" min="0" placeholder="to" value={filters.to} onChange={set('to')} />
      </div>
      {!hideDiscount && (
        <label className={styles.group}>
          <span>Discounted items</span>
          <input type="checkbox" checked={filters.discounted} onChange={set('discounted')} />
        </label>
      )}
      <div className={styles.group}>
        <span>Sorted</span>
        <select value={filters.sort} onChange={set('sort')}>
          {sortOptions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
    </div>
  );
}
