import { useSelector } from 'react-redux';
import CategoryList from '../../components/CategoryList';

export default function CategoriesPage() {
  const categories = useSelector((s) => s.catalog.categories);
  return (
    <section className="container">
      <h1 className="page-title">Categories</h1>
      <CategoryList categories={categories} />
    </section>
  );
}
