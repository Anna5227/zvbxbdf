import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryProducts } from '../../store/slices/catalogSlice';
import ProductsSection from '../../components/ProductsSection';
import NotFoundPage from '../NotFoundPage';

export default function CategoryProductsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { categoryProducts, categoryTitle, status } = useSelector((s) => s.catalog);

  useEffect(() => { dispatch(fetchCategoryProducts(id)); }, [dispatch, id]);

  if (status === 'loading') return <p className="container page-title">Loading…</p>;
  if (status === 'error') return <NotFoundPage />;
  // key: сбрасывает фильтры при переходе в другую категорию
  return <ProductsSection key={id} title={categoryTitle} products={categoryProducts} />;
}
