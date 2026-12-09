import { useMemo, useState } from 'react';
import FilterBar from '../FilterBar';
import ProductList from '../ProductList';
import { finalPrice } from '../../utils/price';

export default function ProductsSection({ title, products, hideDiscount = false }) {
  const [filters, setFilters] = useState({ from: '', to: '', discounted: false, sort: 'default' });

  const visible = useMemo(() => {
    const { from, to, discounted, sort } = filters;
    const list = products.filter((p) => {
      const price = finalPrice(p);
      return (from === '' || price >= +from) && (to === '' || price <= +to) && (!discounted || p.discont_price);
    });
    if (sort === 'high-low') list.sort((a, b) => finalPrice(b) - finalPrice(a));
    if (sort === 'low-high') list.sort((a, b) => finalPrice(a) - finalPrice(b));
    if (sort === 'newest') list.sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0) || b.id - a.id);
    return list;
  }, [products, filters]);

  return (
    <section className="container">
      <h1 className="page-title">{title}</h1>
      <FilterBar filters={filters} onChange={setFilters} hideDiscount={hideDiscount} />
      <ProductList products={visible} />
    </section>
  );
}
