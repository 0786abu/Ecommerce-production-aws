/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  Heart,
  ShoppingBag,
  Star,
  ArrowUpRight,
  LoaderCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Add_to_Cart } from "../redux/action/cartAction";
import { Create_favourite } from "../redux/action/favouriteAction";

const money = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const nameOf = (value) => (typeof value === "string" ? value : value?.name);

const ProductCard = ({ product, badge }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { favourites } = useSelector((state) => state.Favourite);
  const colors =
    product.colors?.filter(
      (color) => typeof color === "string" && color.trim(),
    ) || [];
  const [selectedColor, setSelectedColor] = useState(colors[0] || "");
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const image = product.images?.[0] || product.image;
  const discount = Math.min(100, Math.max(0, Number(product.discount) || 0));
  const price = Number(product.price) || 0;
  const finalPrice = discount ? Math.ceil(price * (1 - discount / 100)) : price;
  const rating = Number(product.rating) || 0;
  const category = nameOf(product.category) || product.parent || "Electronics";
  const saved = favourites?.some((item) => item.productid === product._id);
  const outOfStock = product.stock === 0;
  const detailUrl = `/detail/${product._id}`;

  const requireUser = () => {
    let user;
    try {
      user = JSON.parse(localStorage.getItem("user"));
    } catch {
      user = null;
    }
    if (!user?.isVerified) {
      navigate("/login");
      return false;
    }
    return true;
  };

  const itemData = {
    productid: product._id,
    title: product.title,
    category,
    image,
    brand: nameOf(product.brand),
    price: finalPrice,
  };

  const addToBag = async () => {
    if (!colors.length || !image) {
      navigate(detailUrl);
      return;
    }
    if (!requireUser()) return;
    setAdding(true);
    try {
      await dispatch(
        Add_to_Cart({ ...itemData, quantity: 1, color: selectedColor }),
      );
    } finally {
      setAdding(false);
    }
  };

  const saveProduct = async () => {
    if (!requireUser()) return;
    if (saved) {
      navigate("/favourites");
      return;
    }
    if (!image) {
      navigate(detailUrl);
      return;
    }
    setSaving(true);
    try {
      await dispatch(Create_favourite(itemData));
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="store-product-card">
      <div className="store-product-sheen" aria-hidden="true" />
      <button
        type="button"
        className={`store-product-save ${saved ? "is-saved" : ""}`}
        onClick={saveProduct}
        disabled={saving}
        aria-label={
          saved
            ? `View ${product.title} in favourites`
            : `Save ${product.title} to favourites`
        }
      >
        {saving ? (
          <LoaderCircle size={21} className="store-card-spinner" />
        ) : (
          <Heart
            size={21}
            strokeWidth={1.5}
            fill={saved ? "currentColor" : "none"}
          />
        )}
      </button>

      <div className="store-product-info">
        <span className="store-product-edition">
          {discount > 0
            ? `${discount}% OFF`
            : badge || nameOf(product.brand) || "THE TECH EDIT"}
        </span>
        <Link
          to={detailUrl}
          className="store-product-title"
          title={product.title}
        >
          {product.title}
        </Link>
        <p className="store-product-category">{category}</p>
        <span className="store-product-rating">
          <Star size={13} fill="currentColor" strokeWidth={1.5} />
          {rating > 0 ? rating.toFixed(1) : "New arrival"}
        </span>
        <div className="store-product-price">
          <strong>{money(finalPrice)}</strong>
          {discount > 0 && <del>{money(price)}</del>}
        </div>
      </div>

      <Link
        to={detailUrl}
        className="store-product-image"
        aria-label={`View ${product.title}`}
      >
        {image && !imageFailed ? (
          <img
            src={image}
            alt={product.title}
            loading="lazy"
            className=""
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="store-product-no-image">
            <ShoppingBag size={54} strokeWidth={1} />
            <span>Explore product</span>
          </span>
        )}
      </Link>

      <div className="store-product-controls">
        {colors.length > 0 && (
          <div
            className="store-product-colors"
            role="group"
            aria-label={`Choose color for ${product.title}`}
          >
            {colors.slice(0, 4).map((color) => (
              <button
                type="button"
                key={color}
                className={`store-product-swatch ${selectedColor === color ? "is-selected" : ""}`}
                style={{ "--swatch-color": color }}
                aria-label={`Select ${color}`}
                aria-pressed={selectedColor === color}
                title={color}
                onClick={() => setSelectedColor(color)}
              >
                <span />
              </button>
            ))}
            {colors.length > 4 && (
              <Link
                to={detailUrl}
                className="store-product-more-colors"
                aria-label={`View all ${colors.length} colors`}
              >
                +{colors.length - 4}
              </Link>
            )}
          </div>
        )}
        <button
          type="button"
          className="store-product-bag"
          onClick={addToBag}
          disabled={adding || outOfStock}
        >
          {adding ? (
            <LoaderCircle size={18} className="store-card-spinner" />
          ) : (
            <ShoppingBag size={18} strokeWidth={1.5} />
          )}
          <span>
            {outOfStock
              ? "Out of stock"
              : adding
                ? "Adding..."
                : colors.length
                  ? "Add to bag"
                  : "Choose options"}
          </span>
          {!outOfStock && (
            <ArrowUpRight size={16} className="store-product-bag-arrow" />
          )}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
