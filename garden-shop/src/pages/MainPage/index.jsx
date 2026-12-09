import { useSelector } from 'react-redux';
import Banner from '../../components/Banner';
import SectionHeader from '../../components/SectionHeader';
import CategoryList from '../../components/CategoryList';
import SaleForm from '../../components/SaleForm';
import ProductList from '../../components/ProductList';

export default function MainPage() {
  const { categories, products } = useSelector((s) => s.catalog);
  const sales = products.filter((p) => p.discont_price).slice(0, 4);

  return (
    <>
      <Banner />
      <section className="container">
        <SectionHeader title="Categories" linkText="All categories" to="/categories" />
        <CategoryList categories={categories.slice(0, 4)} />
      </section>
      <SaleForm />
      <section className="container">
        <SectionHeader title="Sale" linkText="All sales" to="/sales" />
        <ProductList products={sales} />
      </section>
    </>
  );
}
