import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from './AdminLayout';
import ProductForm from './ProductForm';
import { Fetch_Product } from '../redux/action/productAction';
import Loader from '../components/Loader';
import { secondaryButton } from './adminUi';

const UpdateProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, loading } = useSelector((state) => state.Product);
  useEffect(() => { dispatch(Fetch_Product(id)); }, [dispatch, id]);
  return <AdminLayout title="Edit product" subtitle="Update product details, images and inventory." actions={<Link to="/admin/dashboard/products" className={secondaryButton}><ArrowLeft size={16} /> Products</Link>}>{loading && product?._id !== id ? <Loader /> : product?._id === id ? <ProductForm key={id} product={product} mode="edit" /> : <p className="rounded-2xl bg-white p-8 text-sm text-[#89968b]">Product not found.</p>}</AdminLayout>;
};

export default UpdateProduct;
