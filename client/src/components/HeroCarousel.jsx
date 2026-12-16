import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import './hero-carousel.css';

const SLIDE_DURATION = 6500;

const slides = [
  {
    label: 'The audio edit',
    eyebrow: '01 / OBJECTS OF DESIRE',
    lead: 'Sound that',
    highlight: 'stays with you.',
    description: 'A more considered way to listen. Discover audio made for every moment worth keeping.',
    image: '/images/hero-luxury-audio.png',
    imagePosition: 'center center',
    href: '/shop?category=Camera%20Bluetooth%20%26%20Headset',
    action: 'Explore audio',
  },
  {
    label: 'The work edit',
    eyebrow: '02 / THE MODERN DESK',
    lead: 'Make room for',
    highlight: 'brighter ideas.',
    description: 'Beautifully capable technology for everything you make, create and imagine.',
    image: '/images/hero-luxury-laptop.png',
    imagePosition: 'center center',
    href: '/shop?category=Computers%20Monitor%20%26%20Laptop',
    action: 'Explore computers',
  },
  {
    label: 'The everyday edit',
    eyebrow: '03 / MADE TO MOVE',
    lead: 'Every detail.',
    highlight: 'Every day.',
    description: 'Wearable essentials with thoughtful design and an instinct for what comes next.',
    image: '/images/hero-luxury-watch.png',
    imagePosition: 'center center',
    href: '/shop?category=Wireless%20%26%20Watches',
    action: 'Explore wearables',
  },
];

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const reducedMotion = useReducedMotion();
  const playing = !paused && !reducedMotion;
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [activeIndex, playing]);

  const goTo = (index) => setActiveIndex((index + slides.length) % slides.length);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 55) goTo(activeIndex + (distance < 0 ? 1 : -1));
    touchStart.current = null;
  };

  return (
    <section
      className="luxury-hero"
      aria-label="Featured collections"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={handleTouchEnd}
    >
      <div className="luxury-hero-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <motion.img
            key={slide.image}
            src={slide.image}
            alt=""
            style={{ objectPosition: slide.imagePosition }}
            initial={false}
            animate={{ opacity: index === activeIndex ? 1 : 0, scale: index === activeIndex && !reducedMotion ? 1 : 1.025 }}
            transition={{ opacity: { duration: reducedMotion ? 0 : .85 }, scale: { duration: reducedMotion ? 0 : 6.5, ease: 'linear' } }}
          />
        ))}
        <div className="luxury-hero-shade" />
      </div>

      <div className="luxury-hero-inner store-container">
        <div className="luxury-hero-topline">
          <span>GADGET <i /> THE EDITION</span>
          <span>CURATED TECH / 2026</span>
        </div>

        <div className="luxury-hero-copy" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reducedMotion ? 0 : .38, ease: 'easeOut' }}
            >
              <p className="luxury-hero-eyebrow"><span />{activeSlide.eyebrow}</p>
              <h1>{activeSlide.lead}<br /><em>{activeSlide.highlight}</em></h1>
              <p className="luxury-hero-description">{activeSlide.description}</p>
              <div className="luxury-hero-actions">
                <Link to={activeSlide.href} className="luxury-hero-primary">{activeSlide.action}<ArrowRight size={18} /></Link>
                <Link to="/shop" className="luxury-hero-secondary">Shop all tech <ArrowRight size={16} /></Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="luxury-hero-bottom">
          <div className="luxury-hero-tabs" role="group" aria-label="Choose featured slide">
            {slides.map((slide, index) => (
              <button
                key={slide.label}
                type="button"
                className={`luxury-hero-tab${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.label}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <span>0{index + 1}</span>{slide.label}
              </button>
            ))}
          </div>
          <div className="luxury-hero-controls">
            {!reducedMotion && (
              <button type="button" className="luxury-hero-play" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Resume automatic slides' : 'Pause automatic slides'}>
                {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
              </button>
            )}
            <button type="button" className="luxury-hero-arrow" onClick={() => goTo(activeIndex - 1)} aria-label="Previous slide"><ArrowLeft size={19} /></button>
            <button type="button" className="luxury-hero-arrow" onClick={() => goTo(activeIndex + 1)} aria-label="Next slide"><ArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
