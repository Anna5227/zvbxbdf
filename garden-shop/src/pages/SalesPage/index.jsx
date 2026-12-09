import { useSelector } from 'react-redux';
import ProductsSection from '../../components/ProductsSection';

export default function SalesPage() {
  const products = useSelector((s) => s.catalog.products);
  const sales = products.filter((p) => p.discont_price);
  return <ProductsSection title="Discounted items" products={sales} hideDiscount />;
}
