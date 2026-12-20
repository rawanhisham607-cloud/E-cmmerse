"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";

const slides = [
  [
    "Fresh Products Delivered",
    "to your Door",
    "Get 20% off your first order",
    "/shop",
    "/shop?deal=1",
  ],
  [
    "Discover Your Favorite",
    "Brands Today",
    "Explore quality products from trusted brands",
    "/brands",
    "/shop",
  ],
  [
    "Everyday Deals,",
    "Just for You",
    "Save on the products you love",
    "/shop?deal=1",
    "/categories",
  ],
];

export default function Slider({ children }: { children: React.ReactNode }) {
  const swiper = useRef<SwiperInstance | null>(null);
  const [index, setIndex] = useState(0);
  return (
    <section className="hero" aria-label="Featured offers">
      {children}
      <Swiper
        className="hero-slides"
        modules={[Autoplay, Keyboard]}
        rewind
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={{
          delay: 5000,
          pauseOnMouseEnter: true,
          disableOnInteraction: false,
        }}
        onSwiper={(instance) => {
          swiper.current = instance;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            instance.autoplay.stop();
          }
        }}
        onSlideChange={(instance) => setIndex(instance.realIndex)}
        onFocusCapture={() => swiper.current?.autoplay.stop()}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            swiper.current?.autoplay.start();
        }}
      >
        {slides.map(([first, second, subtitle, shop, deals], i) => (
          <SwiperSlide key={first}>
            <div className="hero-slide visible" aria-hidden={index !== i}>
              {i === 0 ? (
                <h1>
                  {first}
                  <br />
                  {second}
                </h1>
              ) : (
                <h2>
                  {first}
                  <br />
                  {second}
                </h2>
              )}
              <p>{subtitle}</p>
              <div className="hero-buttons">
                <Link href={shop} tabIndex={index === i ? 0 : -1}>
                  Shop Now
                </Link>
                <Link href={deals} tabIndex={index === i ? 0 : -1}>
                  View Deals
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        className="hero-arrow left"
        aria-label="Previous slide"
        onClick={() => swiper.current?.slidePrev()}
      >
        <ChevronLeft />
      </button>
      <button
        className="hero-arrow right"
        aria-label="Next slide"
        onClick={() => swiper.current?.slideNext()}
      >
        <ChevronRight />
      </button>
      <div className="dots">
        {slides.map(([title], i) => (
          <button
            key={title}
            aria-label={"Go to slide " + (i + 1)}
            aria-current={index === i}
            className={index === i ? "current" : ""}
            onClick={() => swiper.current?.slideTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
