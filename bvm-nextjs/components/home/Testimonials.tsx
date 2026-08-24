"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const TESTIMONIALS = [
  {
    quote:
      '"BVM rebuilt our entire operations system in under two months. Our finance team finally trusts the numbers."',
    name: "Mark Roberts",
    role: "COO, Al Noor Construction",
  },
  {
    quote:
      '"The mobile app delivered by BVM doubled our patient booking velocity in Abu Dhabi within the first 30 days."',
    name: "Lisa Williams",
    role: "VP Tech, MediConnect UAE",
  },
  {
    quote:
      '"Flawless execution, 100% fixed cost clarity, and engineers who actually understand UAE enterprise compliance."',
    name: "Michael Johnson",
    role: "Director, Apex Logistics Dubai",
  },
  {
    quote:
      '"BVM\'s AI automation reduced our manual document verification overhead by over 40% across Sharjah offices."',
    name: "Sarah Al-Maktoum",
    role: "CEO, Dubai Tech Group",
  },
  {
    quote:
      '"BVM rebuilt our entire operations system in under two months. Our finance team finally trusts the numbers."',
    name: "Sarah Al-Maktoum",
    role: "CEO, Dubai Tech Group",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section position-relative">
      <div className="testi-bottom-glow" />

      <div className="container position-relative z-10">
        <div className="row justify-content-center text-center mb-2 px-3">
          <div className="col-12 col-lg-8">
            <div className="testimonials-badge d-inline-flex align-items-center gap-2 mb-3 testi-anim-badge">
              <img src="/images/h.png" alt="Icon" />
              <span>TESTIMONIALS</span>
            </div>

            <h2 className="testimonials-title text-white">
              <span className="testi-line-mask">
                <span className="testi-line-inner anim-text-reveal">
                  What our Clients Say
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div
          className="testimonials-slider-wrapper testi-anim-slider anim-reveal"
          data-cursor="DRAG"
        >
          <Swiper
            className="testimonials-swiper"
            modules={[Autoplay]}
            loop
            centeredSlides
            slidesPerView={1.2}
            spaceBetween={28}
            speed={750}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              768: { slidesPerView: 2, centeredSlides: false },
              1200: { slidesPerView: 2.8, centeredSlides: true },
            }}
            grabCursor
          >
            {TESTIMONIALS.map((t, i) => (
              <SwiperSlide key={`${t.name}-${i}`} className="testimonial-slide">
                <div className="testimonial-bubble mb-4">
                  <div className="quote-badge mb-4">
                    <img src="/images/quotes.png" alt="Quotes" />
                  </div>
                  <p className="testimonial-quote">{t.quote}</p>
                </div>
                <div className="testimonial-client d-flex align-items-center gap-3">
                  <div className="client-avatar">
                    <img src="/images/tq.png" alt={t.name} />
                  </div>
                  <div className="client-meta">
                    <h5 className="client-name text-white mb-1">{t.name}</h5>
                    <p className="client-role mb-0">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
