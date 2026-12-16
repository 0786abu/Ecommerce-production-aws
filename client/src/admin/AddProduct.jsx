import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import ProductForm from "./ProductForm";
import { secondaryButton } from "./adminUi";

const AddProduct = () => (
  <AdminLayout
    title="Add product"
    subtitle="Create a new item for your store catalog."
    actions={
      <Link to="/admin/dashboard/products" className={secondaryButton}>
        <ArrowLeft size={16} /> Products
      </Link>
    }
  >
    <ProductForm />
  </AdminLayout>
);

export default AddProduct;
