/* eslint-disable react/prop-types */
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Star, StarHalf } from 'lucide-react';

const Stars = ({ value, size = 15 }) => (
  <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => star > Math.floor(value) && star - value <= 0.5 && star - value > 0
      ? <StarHalf key={star} size={size} strokeWidth={1.5} fill="currentColor" className="text-[#c59b58]" />
      : <Star key={star} size={size} strokeWidth={1.5} fill={star <= Math.floor(value) ? 'currentColor' : 'none'} className={star <= Math.floor(value) ? 'text-[#c59b58]' : 'text-[#cdd5c9]'} />)}
  </span>
);

const Reviews = ({ reviews = [], rating = 0, onWriteReview }) => {
  const [visibleCount, setVisibleCount] = useState(3);
  const reduceMotion = useReducedMotion();
  const count = reviews.length;
  const average = count ? Number(rating) || reviews.reduce((sum, item) => sum + (Number(item.rating) || 0), 0) / count : 0;
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((item) => Math.round(Number(item.rating)) === stars).length,
  }));

  return (
    <section id="product-reviews" aria-labelledby="reviews-heading" className="mx-auto mt-24 max-w-[1440px] scroll-mt-24 px-4 sm:px-6 lg:px-10">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.23em] text-[#9b7c4f]">The conversation</p>
          <h2 id="reviews-heading" className="font-serif text-3xl tracking-tight text-[#1d3025] sm:text-4xl">Customer reviews<span className="ml-3 align-middle font-sans text-base font-medium text-[#9aa69a]">({count})</span></h2>
        </div>
        {onWriteReview && <button type="button" onClick={onWriteReview} className="inline-flex items-center gap-2 rounded-full border border-[#bacbbb] bg-white px-5 py-3 text-sm font-semibold text-[#28533b] transition hover:border-[#28533b] hover:bg-[#eef3ec]">Write a review <ArrowRight size={16} /></button>}
      </div>

      {count === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-[28px] border border-[#e1e8de] bg-[#f0f3ed] px-6 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#588067]"><MessageCircle size={25} strokeWidth={1.5} /></div>
          <h3 className="mt-5 font-serif text-2xl text-[#20372a]">Be the first to share.</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#7c8b7e]">Your thoughts can help someone find their perfect fit.</p>
          {onWriteReview && <button type="button" onClick={onWriteReview} className="mt-6 rounded-full bg-[#28503a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1c3b2a]">Write the first review</button>}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-9">
          <div className="h-fit rounded-[28px] bg-[#e9efe7] p-7 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#5e7e66]">Overall rating</p>
            <div className="mt-5 flex items-end gap-3"><strong className="font-serif text-6xl font-normal leading-none text-[#1e3b2b]">{average.toFixed(1)}</strong><span className="mb-1 text-sm text-[#788b79]">/ 5</span></div>
            <div className="mt-4"><Stars value={average} size={18} /></div>
            <p className="mt-2 text-xs text-[#819083]">Based on {count} review{count === 1 ? '' : 's'}</p>
            <div className="mt-7 space-y-3" aria-label="Rating distribution">
              {distribution.map(({ stars, count: amount }) => <div key={stars} className="flex items-center gap-3 text-xs text-[#607263]"><span className="w-3">{stars}</span><Star size={12} fill="currentColor" className="text-[#c59b58]" /><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/90"><div className="h-full rounded-full bg-[#a5bca4]" style={{ width: `${amount / count * 100}%` }} /></div><span className="w-5 text-right">{amount}</span></div>)}
            </div>
          </div>
          <div className="space-y-4">
            {reviews.slice(0, visibleCount).map((review, index) => (
              <motion.article key={review._id || index} initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.3, delay: Math.min(index, 3) * 0.05 }} className="rounded-[26px] border border-[#e4e9e0] bg-white p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {review.profile ? <img src={review.profile} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" /> : <div className="grid h-11 w-11 place-items-center rounded-full bg-[#e5eee6] font-serif text-lg text-[#44674b]">{(review.name || 'C').charAt(0).toUpperCase()}</div>}
                    <div><p className="text-sm font-semibold text-[#254232]">{review.name || 'Customer'}</p><p className="mt-0.5 text-[11px] text-[#9ba89d]">Customer review</p></div>
                  </div>
                  <Stars value={Number(review.rating) || 0} />
                </div>
                <p className="mt-5 whitespace-pre-line text-sm leading-7 text-[#627067]">{review.message}</p>
              </motion.article>
            ))}
            {visibleCount < count && <button type="button" onClick={() => setVisibleCount((value) => value + 3)} className="flex w-full items-center justify-center gap-2 rounded-full border border-[#cbd9ca] bg-white px-5 py-3.5 text-sm font-semibold text-[#345c42] transition hover:bg-[#edf3ec]">Show more reviews <ArrowRight size={15} /></button>}
          </div>
        </div>
      )}
    </section>
  );
};

export default Reviews;
