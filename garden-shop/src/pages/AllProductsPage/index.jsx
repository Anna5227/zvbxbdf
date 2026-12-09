import { useSelector } from 'react-redux';
import ProductsSection from '../../components/ProductsSection';

export default function AllProductsPage() {
  const products = useSelector((s) => s.catalog.products);
  return <ProductsSection title="All products" products={products} />;
}
