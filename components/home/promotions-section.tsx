// components/home/promotions-section.tsx

import Image from "next/image";
import Link from "next/link";

const promoCards = [
  { id: 1, image: "/promo-small.png", alt: "Торты на заказ" },
  { id: 2, image: "/promo-small.png", alt: "Торты на заказ" },
  { id: 3, image: "/promo-small.png", alt: "Торты на заказ" },
  { id: 4, image: "/promo-small.png", alt: "Торты на заказ" },
];

export function PromotionsSection() {
  return (
    <section
      id="promotions"
      className="relative overflow-hidden pt-[64px] pb-[62px]"
    >
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="text-center">
          <h2 className="text-[58px] font-black leading-none tracking-[-0.03em] text-[#111111]">
            Наши <span className="text-[#efc11a]">акции</span>
          </h2>
        </div>

        <div className="mx-auto mt-[52px] grid max-w-[1110px] grid-cols-1 gap-[28px] lg:grid-cols-[543px_542px] lg:items-start">

          <Link
            href="#catalog"
            className="group relative block h-[404px] overflow-hidden rounded-[22px] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
          >
            <Image
              src="/promo-small.png"
              alt="Большая акция"
              fill
              sizes="543px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              priority
            />
          </Link>


          <div className="grid grid-cols-1 gap-[28px] sm:grid-cols-2">
            {promoCards.map((card) => (
              <Link
                key={card.id}
                href="#catalog"
                className="group relative block h-[188px] overflow-hidden rounded-[18px] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.04)]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="257px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-[50px] flex justify-center">
          <Link
            href="#catalog"
            className="inline-flex h-[46px] min-w-[161px] items-center justify-center rounded-full bg-[#efc11a] px-[34px] text-[28px] font-semibold leading-none text-white transition-all duration-300 hover:bg-[#ddb115] hover:shadow-[0_8px_20px_rgba(239,193,26,0.28)]"
          >
            <span className="translate-y-[-1px] text-[15px] font-bold">
              Все акции
            </span>
          </Link>
        </div>
      </div>


      <div className="pointer-events-none absolute -right-[90px] -bottom-[20px] hidden xl:block">
        <Image
          src="/promo-girl.png"
          alt="Декоративный персонаж"
          width={500}
          height={500}
          className="h-auto w-[300px]"
        />
      </div>
    </section>
  );
}