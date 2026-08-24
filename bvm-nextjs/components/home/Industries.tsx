"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

const INDUSTRIES = [
  { idx: "01", title: "Construction", img: "/images/i1.png" },
  { idx: "02", title: "Healthcare", img: "/images/i2.png" },
  { idx: "03", title: "Education", img: "/images/i3.png" },
  { idx: "04", title: "Real Estate", img: "/images/i4.png" },
  { idx: "05", title: "Manufacturing", img: "/images/i5.png" },
  { idx: "06", title: "Retail", img: "/images/i6.png" },
];

function IndustryCard({
  idx,
  title,
  img,
}: {
  idx: string;
  title: string;
  img: string;
}) {
  return (
    <div className="industry-card">
      <div className="image-reveal-wrapper">
        <div className="image-reveal-mask" />
        <div
          className="industry-card-bg image-reveal-img"
          style={{ backgroundImage: `url('${img}')` }}
        />
      </div>
      <div className="industry-card-overlay-hover" />
      <div className="card-index-tag">{idx}</div>
      <div className="industry-card-content">
        <span className="industry-card-title">{title}</span>
        <span className="industry-card-arrow">
          <svg
            width="14"
            height="14"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.5 10.5L10.5 1.5M10.5 1.5H3.5M10.5 1.5V8.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default function Industries() {
  return (
    <section className="industries-section position-relative">
      <div className="industries-bottom-glow" />

      <div className="container position-relative z-10 text-center">
        <div className="industries-badge d-inline-flex align-items-center gap-2 mb-3 industries-anim-badge">
          <img src="/images/h.png" alt="Icon" />
          <span>INDUSTRIES</span>
        </div>

        <h2 className="industries-title text-white">
          <span className="industries-line-mask">
            <span className="industries-line-inner anim-text-reveal">
              Built for the Sectors
            </span>
          </span>
          <span className="industries-line-mask">
            <span className="industries-line-inner anim-text-reveal">
              Driving the UAE
            </span>
          </span>
        </h2>
      </div>

      <div
        className="industries-carousel-container container-fluid px-0 position-relative z-10 industries-anim-swiper"
        data-cursor="DRAG"
      >
        <Swiper
          className="industries-swiper overflow-visible"
          modules={[Autoplay, FreeMode]}
          loop
          slidesPerView="auto"
          spaceBetween={24}
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          freeMode={{
            enabled: true,
            momentum: true,
            momentumRatio: 0.8,
            momentumBounce: false,
          }}
          allowTouchMove
          simulateTouch
          grabCursor
          onTouchStart={(swiper) => {
            if (swiper.autoplay) swiper.autoplay.stop();
          }}
          onTouchEnd={(swiper) => {
            if (swiper.autoplay) swiper.autoplay.start();
          }}
        >
          {INDUSTRIES.map((item) => (
            <SwiperSlide key={item.idx} className="industry-slide">
              <IndustryCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
