// components/home/delivery-section.tsx

import {
  CreditCard,
  ReceiptText,
  MonitorCheck,
  Truck,
} from "lucide-react";

const deliveryCards = [
  {
    id: 1,
    icon: CreditCard,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  {
    id: 2,
    icon: ReceiptText,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  {
    id: 3,
    icon: MonitorCheck,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  {
    id: 4,
    icon: Truck,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
];

export function DeliverySection() {
  return (
    <section id="delivery" className="bg-[#dbe3ec] pt-[48px] pb-[70px]">
      <div className="mx-auto max-w-[1240px] px-4">
        <h2 className="text-center text-[28px] font-extrabold leading-none text-[#efc11a] sm:text-[34px] pb-[30px]">
          Оплата и доставка
        </h2>

        <div className="mx-auto mt-[42px] grid max-w-[1110px] grid-cols-1 gap-x-[30px] gap-y-[26px] sm:grid-cols-2 xl:grid-cols-4">
          {deliveryCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="relative flex h-[103px] items-center justify-center rounded-[16px] bg-[#f7f7f7] px-[20px] pt-[26px] pb-[16px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
              >
                <div className="absolute left-1/2 top-0 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f7f7f7]">
                  <Icon className="h-[28px] w-[28px] stroke-[1.8] text-[#ff4d73]" />
                </div>

                <p className="max-w-[210px] text-center text-[14px] font-extrabold leading-[1.45] text-[#4a4343]">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-[34px] max-w-[1110px] overflow-hidden rounded-[18px]">
          <iframe
            src="https://maps.google.com/maps?q=55.690797,37.611128&z=16&output=embed"
            width="100%"
            height="325"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[325px] w-full"
          />
        </div>
      </div>
    </section>
  );
}