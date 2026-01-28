import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

interface ContainerProps {
  onFinish: () => void;
}

const slides = [
  {
    title: "Welcome 🐱",
    text: "Meet your new favorite app companion.",
    image:
      "https://i.pinimg.com/736x/e3/24/f7/e324f790cfe0a51d76f98356475cc408.jpg",
    link: "https://www.pinterest.com/search/pins/?q=cute%20cats",
    linkText: "See cute cats →",
  },
  {
    title: "Stay Organized",
    text: "Everything you need, right at your paws.",
    image:
      "https://i.pinimg.com/736x/1b/fc/e9/1bfce97a85aecdd0c0a0cd48348c15ef.jpg",
    link: "https://www.pinterest.com/search/pins/?q=cute%20cat%20illustration",
    linkText: "Explore illustrations →",
  },
];

const Intro: React.FC<ContainerProps> = ({ onFinish }) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const lastIndex = slides.length - 1;

  return (
    <Swiper
      onSwiper={swiper => (swiperRef.current = swiper)}
      style={{ height: "100vh" }}>
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "24px",
              textAlign: "center",
            }}>
            <img
              src={slide.image}
              alt={slide.title}
              style={{
                width: "220px",
                maxWidth: "80%",
                borderRadius: "16px",
                marginBottom: "24px",
                objectFit: "cover",
              }}
            />

            <h2 style={{ fontSize: "1.5rem", marginBottom: "8px" }}>
              {slide.title}
            </h2>

            <p style={{ opacity: 0.7, marginBottom: "16px" }}>{slide.text}</p>

            <a
              href={slide.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#6366f1",
                fontWeight: 500,
                textDecoration: "none",
              }}>
              {slide.linkText}
            </a>

            {/* Buttons */}
            <div
              style={{
                marginTop: "32px",
                display: "flex",
                gap: "16px",
              }}>
              <button
                onClick={onFinish}
                style={{
                  background: "none",
                  border: "none",
                  color: "#999",
                  fontSize: "14px",
                  cursor: "pointer",
                }}>
                Skip
              </button>

              {index === lastIndex ? (
                <button
                  onClick={onFinish}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "12px",
                    border: "none",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}>
                  Get Started
                </button>
              ) : (
                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "12px",
                    border: "none",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}>
                  Next →
                </button>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Intro;
