import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import ProductCard from "./ProductCard";
import {
  Create_Rating,
  Fetch_Product,
  Fetch_Products,
} from "../redux/action/productAction";
import { Add_to_Cart } from "../redux/action/cartAction";
import { Create_favourite } from "../redux/action/favouriteAction";
import Loader from "./Loader";
import Review from "./Reviews";

const nameOf = (value) =>
  typeof value === "string" ? value : value?.name || "";
const money = (value) =>
  `$${Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

const Detail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, products, loading, ratingloading } = useSelector(
    (state) => state.Product,
  );
  const { cartloading } = useSelector((state) => state.Cart);
  const { addloading } = useSelector((state) => state.Favourite);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const related = useMemo(
    () =>
      products?.filter(
        (item) =>
          item.category === product?.category && product?._id !== item._id,
      ) || [],
    [products, product],
  );
  const images = product?.images?.filter(Boolean) || [];
  const colors =
    product?.colors?.filter(
      (item) => typeof item === "string" && item.trim(),
    ) || [];
  const selectedColor = colors.includes(color) ? color : colors[0] || "";
  const price = Number(product?.price) || 0;
  const discount = Math.min(100, Math.max(0, Number(product?.discount) || 0));
  const finalPrice = discount ? Math.ceil(price * (1 - discount / 100)) : price;
  const reviewCount = product?.reviews?.length || 0;
  const averageRating = Number(product?.rating) || 0;
  const outOfStock = Number(product?.stock) <= 0;
  const activeImage = images.includes(mainImage) ? mainImage : images[0];

  useEffect(() => {
    dispatch(Fetch_Product(id));
    dispatch(Fetch_Products());
  }, [dispatch, id]);

  useEffect(() => {
    setMainImage("");
    setQuantity(1);
    setColor("");
    setMessage("");
    setRating(0);
    setOpen(false);
  }, [id]);

  const closeReview = () => {
    setOpen(false);
    setMessage("");
    setRating(0);
  };

  const submitReview = (event) => {
    event.preventDefault();
    if (!rating || !message.trim() || ratingloading) return;
    dispatch(
      Create_Rating(id, { rating, message: message.trim() }, closeReview),
    );
  };

  const addToCart = () => {
    if (!product || outOfStock || cartloading) return;
    dispatch(
      Add_to_Cart({
        productid: product._id,
        title: product.title,
        category: product.category,
        image: images[0],
        quantity: Math.min(quantity, Number(product.stock)),
        brand: product.brand,
        price: finalPrice,
        color: selectedColor,
      }),
    );
  };

  const addToFavourite = () => {
    if (!product || addloading) return;
    dispatch(
      Create_favourite({
        productid: product._id,
        title: product.title,
        category: product.category,
        image: images[0],
        brand: product.brand,
        price: product.price,
      }),
    );
  };

  const moveImage = (direction) => {
    if (images.length < 2) return;
    const current = images.indexOf(activeImage);
    setMainImage(images[(current + direction + images.length) % images.length]);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f4] text-[#202a27]">
      <AnimatePresence>
        {open && (
          <Dialog
            static
            open={open}
            onClose={closeReview}
            className="relative z-[80]"
          >
            <motion.div
              className="fixed inset-0 bg-[#16221f]/55 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
              <DialogPanel className="w-full max-w-lg">
                <motion.div
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 24,
                    scale: reduceMotion ? 1 : 0.97,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 16,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.22 }}
                  className="relative rounded-[28px] bg-[#fbfbf8] p-6 shadow-[0_30px_90px_rgba(10,25,20,0.2)] sm:p-9"
                >
                  <button
                    type="button"
                    onClick={closeReview}
                    aria-label="Close review form"
                    className="absolute right-5 top-5 rounded-full p-2 text-[#67716d] transition hover:bg-[#edf1ec] hover:text-[#202a27]"
                  >
                    <X size={19} />
                  </button>
                  <div className="mb-7 inline-flex rounded-full bg-[#e6eee8] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#3b654d]">
                    Your experience matters
                  </div>
                  <DialogTitle className="font-serif text-3xl leading-tight text-[#172720] sm:text-4xl">
                    Share your thoughts.
                  </DialogTitle>
                  <p className="mt-3 text-sm leading-6 text-[#7c8680]">
                    How was your experience with {product?.title}?
                  </p>
                  <form onSubmit={submitReview} className="mt-8 space-y-6">
                    <div>
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#58675d]">
                        Your rating
                      </p>
                      <div
                        className="flex gap-2"
                        role="group"
                        aria-label="Choose a rating"
                      >
                        {[1, 2, 3, 4, 5].map((value) => (
                          <motion.button
                            key={value}
                            type="button"
                            whileHover={
                              reduceMotion ? undefined : { scale: 1.12 }
                            }
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setRating(value)}
                            aria-label={`${value} star${value > 1 ? "s" : ""}`}
                            aria-pressed={rating === value}
                            className={`rounded-xl p-2.5 transition-colors ${value <= rating ? "bg-[#fff3d8] text-[#d9a642]" : "bg-[#eff1ec] text-[#aeb5aa] hover:text-[#d9a642]"}`}
                          >
                            <Star
                              size={24}
                              strokeWidth={1.7}
                              fill={value <= rating ? "currentColor" : "none"}
                            />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="review-message"
                        className="mb-3 block text-xs font-bold uppercase tracking-[0.16em] text-[#58675d]"
                      >
                        Your review
                      </label>
                      <textarea
                        id="review-message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        required
                        minLength={3}
                        rows={5}
                        placeholder="Tell us what you loved about this product..."
                        className="w-full resize-none rounded-2xl border border-[#dfe5db] bg-white p-4 text-sm leading-6 text-[#24332a] outline-none transition placeholder:text-[#adb7ad] focus:border-[#47745b] focus:ring-4 focus:ring-[#47745b]/10"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!rating || !message.trim() || ratingloading}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#254634] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#193a2a] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {ratingloading ? "Submitting..." : "Submit review"}{" "}
                      <ArrowRight size={17} />
                    </button>
                  </form>
                </motion.div>
              </DialogPanel>
            </div>
          </Dialog>
        )}
      </AnimatePresence>

      {loading && product?._id !== id ? (
        <Loader />
      ) : !product || product._id !== id ? (
        <div className="mx-auto flex min-h-[55vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
          <ShoppingBag size={42} strokeWidth={1.2} className="text-[#83968a]" />
          <h1 className="mt-5 font-serif text-3xl">Product unavailable</h1>
          <p className="mt-2 text-sm text-[#718078]">
            We couldn’t find this product right now.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#254634] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} /> Back to shop
          </Link>
        </div>
      ) : (
        <main className="pb-20">
          <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-10 lg:pt-9">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-[#87928b] sm:mb-10"
            >
              <Link to="/" className="transition hover:text-[#264a37]">
                Home
              </Link>
              <ChevronRight size={13} />
              <Link to="/shop" className="transition hover:text-[#264a37]">
                Shop
              </Link>
              <ChevronRight size={13} />
              <span className="text-[#486953]">
                {nameOf(product.category) || "Product"}
              </span>
            </nav>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-12 xl:gap-20">
              <motion.section
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                aria-label="Product images"
                className="min-w-0 lg:sticky lg:top-24 lg:self-start"
              >
                <div className="relative flex aspect-[1.08] items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#edf0e9] via-[#f5f5f0] to-[#e9eee7] sm:aspect-[1.14] sm:rounded-[34px]">
                  <div
                    className="pointer-events-none absolute inset-[12%] rounded-full border border-white/65"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-[22%] rounded-full border border-white/55"
                    aria-hidden="true"
                  />
                  {discount > 0 && (
                    <span className="absolute left-5 top-5 z-10 rounded-full bg-[#244734] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-white sm:left-7 sm:top-7">
                      {discount}% off
                    </span>
                  )}
                  <AnimatePresence mode="wait">
                    {activeImage ? (
                      <motion.img
                        key={activeImage}
                        src={activeImage}
                        alt={product.title}
                        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="relative z-[1] h-[82%] w-[82%] object-contain drop-shadow-[0_24px_28px_rgba(30,45,35,0.13)]"
                      />
                    ) : (
                      <motion.div
                        key="empty"
                        className="flex flex-col items-center gap-4 text-[#8b9e90]"
                      >
                        <ShoppingBag size={60} strokeWidth={1} />
                        <span className="text-sm">Image coming soon</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {images.length > 1 && (
                    <div className="absolute bottom-5 right-5 z-10 flex gap-2 sm:bottom-7 sm:right-7">
                      <button
                        type="button"
                        onClick={() => moveImage(-1)}
                        aria-label="Previous product image"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-white/90 text-[#294b38] shadow-sm transition hover:bg-white"
                      >
                        <ArrowLeft size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveImage(1)}
                        aria-label="Next product image"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-white/90 text-[#294b38] shadow-sm transition hover:bg-white"
                      >
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  )}
                  <span className="absolute bottom-6 left-7 z-10 text-[10px] font-bold tracking-[0.18em] text-[#728378]">
                    {String(
                      Math.max(1, images.indexOf(activeImage) + 1),
                    ).padStart(2, "0")}{" "}
                    / {String(Math.max(1, images.length)).padStart(2, "0")}
                  </span>
                </div>
                {images.length > 1 && (
                  <div
                    className="mt-4 flex gap-3 overflow-x-auto pb-1"
                    role="group"
                    aria-label="Product image thumbnails"
                  >
                    {images.map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setMainImage(image)}
                        aria-label={`View product image ${index + 1}`}
                        aria-pressed={activeImage === image}
                        className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-[#eef1eb] p-1.5 transition sm:h-24 sm:w-24 ${activeImage === image ? "border-[#305b42] shadow-[0_5px_16px_rgba(39,80,56,0.15)]" : "border-transparent hover:border-[#b8c9ba]"}`}
                      >
                        <img
                          src={image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
                <div className="mt-5 flex items-center gap-2 text-xs text-[#788980]">
                  <Sparkles size={15} className="text-[#b48d52]" /> A closer
                  look at the details
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="min-w-0 py-1 lg:py-3"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#c5a875]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8c7554]">
                    {nameOf(product.brand) || "The collection"}
                  </p>
                </div>
                <h1 className="max-w-xl font-serif text-[clamp(2.4rem,4.2vw,4.7rem)] leading-[1.07] tracking-[-0.035em] text-[#1d2f25]">
                  {product.title}
                </h1>
                <a
                  href="#product-reviews"
                  className="mt-6 inline-flex items-center gap-3 text-sm text-[#5c6e62] transition hover:text-[#254634]"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf2ea] px-3 py-1.5 font-semibold text-[#2d593f]">
                    <Star size={14} fill="currentColor" />
                    {reviewCount ? averageRating.toFixed(1) : "New"}
                  </span>
                  <span>
                    {reviewCount
                      ? `${reviewCount} customer review${reviewCount === 1 ? "" : "s"}`
                      : "Be the first to review"}
                  </span>
                  <ArrowRight size={14} />
                </a>
                <p className="mt-6 max-w-xl whitespace-pre-line text-[15px] leading-7 text-[#66736a]">
                  {product.description}
                </p>
                <div className="my-8 h-px bg-[#dce3d9]" />
                <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                  <strong className="font-serif text-4xl font-normal tracking-tight text-[#1d3828] sm:text-5xl">
                    {money(finalPrice)}
                  </strong>
                  {discount > 0 && (
                    <>
                      <span className="pb-1 text-base text-[#9fa9a0] line-through">
                        {money(price)}
                      </span>
                      <span className="mb-1 rounded-full bg-[#e8f0e7] px-3 py-1 text-xs font-bold text-[#3b7650]">
                        Save {money(price - finalPrice)}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#528165]">
                  <span
                    className={`h-2 w-2 rounded-full ${outOfStock ? "bg-[#d38c69]" : "bg-[#65a579]"}`}
                  />
                  {outOfStock
                    ? "Currently out of stock"
                    : `${product.stock} available`}
                </p>
                {colors.length > 0 && (
                  <div className="mt-9">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.17em] text-[#344d3c]">
                        Choose color
                      </span>
                      <span className="text-xs text-[#819086]">
                        {selectedColor}
                      </span>
                    </div>
                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Choose color"
                    >
                      {colors.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setColor(item)}
                          aria-pressed={selectedColor === item}
                          className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${selectedColor === item ? "border-[#2d5940] bg-[#eaf0e8] text-[#244532]" : "border-[#dce3d9] bg-white text-[#66746b] hover:border-[#a4bcaa]"}`}
                        >
                          {selectedColor === item && <Check size={14} />}
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <span className="text-xs font-bold uppercase tracking-[0.17em] text-[#344d3c]">
                    Quantity
                  </span>
                  <div
                    className="inline-flex h-12 items-center rounded-full border border-[#dce3d9] bg-white p-1"
                    role="group"
                    aria-label="Quantity"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((value) => Math.max(1, value - 1))
                      }
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-[#eef3ed] disabled:opacity-35"
                    >
                      <Minus size={16} />
                    </button>
                    <span
                      className="min-w-9 text-center text-sm font-semibold"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((value) =>
                          Math.min(Number(product.stock), value + 1),
                        )
                      }
                      disabled={outOfStock || quantity >= Number(product.stock)}
                      aria-label="Increase quantity"
                      className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-[#eef3ed] disabled:opacity-35"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="mt-7 flex gap-3">
                  <motion.button
                    type="button"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={addToCart}
                    disabled={outOfStock || cartloading}
                    className="flex min-h-14 flex-1 items-center justify-center gap-3 rounded-full bg-[#254a35] px-6 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(37,74,53,0.16)] transition hover:bg-[#1a3b29] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag size={18} strokeWidth={1.7} />
                    {outOfStock
                      ? "Out of stock"
                      : cartloading
                        ? "Adding..."
                        : "Add to bag"}
                    <ArrowRight size={17} className="hidden sm:block" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={addToFavourite}
                    disabled={addloading}
                    aria-label="Add to favourites"
                    title="Add to favourites"
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#d5ded4] bg-white text-[#315742] transition hover:border-[#315742] hover:bg-[#f0f4ee] disabled:opacity-50"
                  >
                    <Heart size={20} strokeWidth={1.6} />
                  </motion.button>
                </div>
                <div className="mt-8 grid gap-3 rounded-[24px] border border-[#e1e7df] bg-[#f1f4ee] p-5 sm:grid-cols-3 sm:gap-4 sm:p-6">
                  {[
                    {
                      icon: Truck,
                      title: "Free delivery",
                      detail: "Orders over $1,000",
                    },
                    {
                      icon: RotateCcw,
                      title: "Easy returns",
                      detail: "Within 15 days",
                    },
                    {
                      icon: PackageCheck,
                      title: "Cash on delivery",
                      detail: "Available",
                    },
                  ].map(({ icon: Icon, title, detail }) => (
                    <div
                      key={title}
                      className="flex items-center gap-3 sm:flex-col sm:items-start"
                    >
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#376249]">
                        <Icon size={18} strokeWidth={1.6} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#304a38]">
                          {title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#8b988d]">
                          {detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#88958a]">
                  <span>
                    Category{" "}
                    <strong className="ml-1 font-medium text-[#49634f]">
                      {nameOf(product.category)}
                    </strong>
                  </span>
                  <span>
                    Brand{" "}
                    <strong className="ml-1 font-medium text-[#49634f]">
                      {nameOf(product.brand)}
                    </strong>
                  </span>
                </div>
              </motion.section>
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="grid gap-6 rounded-[30px] bg-[#1d3a2a] p-7 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-10">
              <div>
                <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#bdd0bd]">
                  <Sparkles size={15} /> Curated with care
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl">
                  The details make the difference.
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-[#c0cfc1]">
                  Explore every angle, choose your finish, and find the right
                  fit for your space and style.
                </p>
              </div>
              <a
                href="#product-reviews"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-semibold transition hover:bg-white hover:text-[#1d3a2a]"
              >
                Read customer reviews <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {related.length > 0 && (
            <div className="popular-products mt-20 max-w-7xl mx-auto p-2">
              <h2 className=" text-4xl font-[700] border-l-4 border-orange-600 pl-4">
                Related Products
              </h2>
              <div className="store-product-grid mt-10">
                {related?.slice(0, 8).map((item) => {
                  return <ProductCard key={item._id} product={item} />;
                })}
              </div>
            </div>
          )}

          <Review
            reviews={product.reviews || []}
            rating={averageRating}
            onWriteReview={() => setOpen(true)}
          />
        </main>
      )}
    </div>
  );
};

export default Detail;
