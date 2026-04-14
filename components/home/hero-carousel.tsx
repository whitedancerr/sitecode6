"use client";

// components/home/hero-carousel.tsx

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Slide = {
  id: number;
  image: string;
  alt: string;
};

const slides: Slide[] = [
  { id: 1, image: "/banner-1.png", alt: "Слайс за 149 рублей" },
  { id: 2, image: "/banner-2.png", alt: "Fibo yellow" },
  { id: 3, image: "/banner-3.png", alt: "Fibo dark" },
  { id: 4, image: "/banner-1.png", alt: "Слайс за 149 рублей" },
];

export function HeroCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const visibleSlides = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => {
      return slides[(startIndex + i) % slides.length];
    });
  }, [startIndex]);

  const handlePrev = () => {
    setDirection("left");
    setStartIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setDirection("right");
    setStartIndex((prev) => (prev + 1) % slides.length);
  };

  const variants = {
    enter: (dir: "left" | "right") => ({
      opacity: 0,
      x: dir === "right" ? 40 : -40,
      scale: 0.985,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (dir: "left" | "right") => ({
      opacity: 0,
      x: dir === "right" ? -40 : 40,
      scale: 0.985,
    }),
  };

  return (
    <section className="pt-4 sm:pt-5">
      <div className="">

        <div className="flex gap-4 overflow-x-auto pb-2 lg:hidden">
          <AnimatePresence mode="popLayout" custom={direction}>
            {visibleSlides.map((slide, index) => {
              const isSide = index === 0 || index === 3;

              return (
                <motion.div
                  key={`${slide.id}-${startIndex}-${index}`}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className={`relative shrink-0 overflow-hidden rounded-[10px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] ${
                    index === 1 || index === 2
                      ? "h-[180px] w-[320px]"
                      : "h-[180px] w-[220px]"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    priority
                  />

                  {isSide && (
                    <div className="pointer-events-none absolute inset-0 z-10 bg-[rgba(245,245,245,0.38)]" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="hidden items-center grid-cols-[260px_1fr_1fr_260px] gap-4 lg:grid ">
          {visibleSlides.map((slide, index) => {
            const isSide = index === 0 || index === 3;
            const isLeft = index === 0;
            const isRight = index === 3;

            return (
              <div
                key={`wrapper-${index}`}
                className={`relative overflow-hidden rounded-[10px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.2) ] ${
                  isSide ? "h-[260px]" : "h-[370px]"
                }`}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`${slide.id}-${startIndex}-${index}`}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                      priority
                    />

                    {isSide && (
                      <>
                        <div className="pointer-events-none absolute inset-0 z-10 bg-[rgba(245,245,245,0.8)]" />
                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[38%] bg-gradient-to-r from-white/35 to-transparent" />
                        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[22%] bg-gradient-to-l from-white/20 to-transparent" />
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                {isLeft && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Предыдущий слайд"
                    className="absolute right-[14px] top-1/2 z-20 flex h-[28px] w-[28px] -translate-y-1/2 items-center justify-center rounded-full bg-[#f0c419] text-[#2d2d2d] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#e3b400]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                {isRight && (
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Следующий слайд"
                    className="absolute left-[14px] top-1/2 z-20 flex h-[28px] w-[28px] -translate-y-1/2 items-center justify-center rounded-full bg-[#f0c419] text-[#2d2d2d] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#e3b400]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}