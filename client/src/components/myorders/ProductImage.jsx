/* eslint-disable react/prop-types */
import { Package } from "lucide-react";

const ProductImage = ({ image, title, className = "h-14 w-14" }) => (
  <div className={`${className} shrink-0 overflow-hidden rounded-xl bg-[#f0f2ed] ring-1 ring-[#e8ece5]`}>
    {image ? (
      <img src={image} alt={title || "Product"} loading="lazy" className="h-full w-full object-cover" />
    ) : (
      <span className="grid h-full w-full place-items-center text-[#9aaa9b]"><Package size={20} /></span>
    )}
  </div>
);

export default ProductImage;
