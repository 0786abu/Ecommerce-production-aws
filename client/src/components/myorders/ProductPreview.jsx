/* eslint-disable react/prop-types */
import ProductImage from "./ProductImage";

const ProductPreview = ({ items = [] }) => {
  const first = items[0];
  if (!first) return <span className="text-sm text-[#8b978d]">No items</span>;

  return (
    <div className="flex min-w-0 items-center gap-3">
      <ProductImage image={first.image} title={first.title} className="h-14 w-14 sm:h-16 sm:w-16" />
      <div className="min-w-0">
        <p className="max-w-[230px] truncate text-sm font-semibold text-[#24362b]" title={first.title}>{first.title}</p>
        <p className="mt-1 text-xs text-[#8a998d]">
          Qty {first.quantity}{items.length > 1 ? ` · +${items.length - 1} more item${items.length > 2 ? "s" : ""}` : ""}
        </p>
      </div>
    </div>
  );
};

export default ProductPreview;
