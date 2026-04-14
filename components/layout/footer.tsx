// components/layout/footer.tsx

import Image from "next/image";
import Link from "next/link";
import { AtSign } from "lucide-react";

const socialLinks = [
  {
    id: 1,
    href: "#",
    type: "vk",
    label: "VK",
    image: "/vk.png",
    width: 28,
    height: 28,
  },
  {
    id: 2,
    href: "#",
    type: "mail",
    label: "Email",
    icon: AtSign,
  },
  {
    id: 3,
    href: "#",
    type: "max",
    label: "Max",
    image: "/max.png",
    width: 28,
    height: 28,
  },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#f3f3f3] pt-[54px] pb-[56px]"
    >
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="grid grid-cols-1 gap-y-[34px] xl:grid-cols-[1.05fr_1fr] xl:gap-x-[60px]">
          {/* Левая часть */}
          <div>
            <Link
              href="/"
              className="inline-block transition-opacity duration-300 hover:opacity-90"
            >
              <Image
                src="/logo.png"
                alt="Fibo Pasta Bar"
                width={88}
                height={82}
                className="h-auto w-[88px]"
                priority
              />
            </Link>

            <div className="mt-[34px] grid grid-cols-1 gap-y-[26px] md:grid-cols-2">
              <div>
                <h3 className="text-[18px] font-extrabold leading-none text-[#3d3d3d]">
                  Калорийность и состав
                </h3>
              </div>

              <div>
                <h3 className="text-[18px] font-extrabold leading-none text-[#3d3d3d]">
                  Правовая информация
                </h3>
              </div>
            </div>

            <div className="mt-[34px]">
              <h3 className="text-[18px] font-extrabold leading-none text-[#3d3d3d]">
                Мы в соцсетях
              </h3>

              <div className="mt-[24px] grid grid-cols-1 gap-y-[14px] text-[18px] font-medium leading-none text-[#5a5a5a] md:grid-cols-3">
                <span>ВКонтакте</span>
                <span>Max</span>
                <span>Москва ул. Проспект</span>
                <span className="md:col-start-3">Вернадского 86В</span>
              </div>
            </div>

            <p className="mt-[56px] text-[16px] font-semibold leading-none text-[#4d4d4d]">
              Все права защищены © 2026
            </p>
          </div>

          {/* Правая часть */}
          <div className="xl:pl-[28px]">
            <h3 className="text-[18px] font-extrabold uppercase leading-none text-[#1f1f1f]">
              Остались вопросы? А мы всегда на связи:
            </h3>

            <div className="mt-[34px] grid grid-cols-[102px_1fr_102px] gap-[20px]">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-label={item.label}
                    className={`flex h-[52px] items-center justify-center rounded-[14px] border border-[#d8dee7] bg-transparent transition-all duration-300 hover:bg-white hover:shadow-[0_8px_20px_rgba(0,0,0,0.05)] ${
                      item.type === "mail" ? "px-[18px]" : ""
                    }`}
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.label}
                        width={item.width}
                        height={item.height}
                        className="h-auto w-[28px]"
                      />
                    ) : Icon ? (
                      <Icon className="h-[24px] w-[24px] stroke-[2.2] text-[#121212]" />
                    ) : null}
                  </Link>
                );
              })}
            </div>

            <Link
              href="#"
              className="mt-[16px] flex h-[52px] w-full items-center justify-center rounded-[14px] border border-[#d8dee7] text-[18px] font-bold leading-none text-[#4a4a4a] transition-all duration-300 hover:bg-white hover:shadow-[0_8px_20px_rgba(0,0,0,0.05)]"
            >
              Написать нам
            </Link>

            <a
              href="tel:+74993918449"
              className="mt-[48px] inline-block text-[32px] font-extrabold leading-none tracking-[0.01em] text-[#efc11a] transition-colors duration-300 hover:text-[#d8ac10]"
            >
              8 499 391-84-49
            </a>

            <div>
              <button
                type="button"
                className="mt-[26px] inline-flex h-[42px] min-w-[182px] items-center justify-center rounded-full bg-[#ececef] px-[28px] text-[16px] font-bold leading-none text-[#737983] transition-all duration-300 hover:bg-[#e4e4e8]"
              >
                Заказать звонок
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Декоративная надпись справа снизу */}
      <div className="pointer-events-none absolute right-[-8px] bottom-[-6px] hidden xl:block">
        <Image
          src="/footer-decor.png"
          alt="pizza pasta fibo"
          width={370}
          height={164}
          className="h-auto w-[370px]"
        />
      </div>
    </footer>
  );
}