// components/layout/header.tsx

import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Пицца", href: "#catalog" },
  { label: "Паста", href: "#catalog" },
  { label: "Супы", href: "#catalog" },
  { label: "Салаты", href: "#catalog" },
  { label: "Напитки", href: "#catalog" },
  { label: "Десерты", href: "#catalog" },
  { label: "Бакалея", href: "#catalog" },
  { label: "Антипасти", href: "#catalog" },
  { label: "Акции", href: "#promotions" },
  { label: "Комбо", href: "#promotions" },
  { label: "Контакты", href: "#footer" },
  { label: "Войти", href: "#footer" },
];

export function Header() {
  return (
    <header className="w-full border-b border-[#ececec] bg-white">
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="flex min-h-[76px] items-center justify-between gap-6">

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="shrink-0 transition-opacity duration-300 hover:opacity-90"
            >
              <Image
                src="/logo.png"
                alt="Fibo Pasta Bar"
                width={78}
                height={58}
                className="h-auto w-[78px]"
                priority
              />
            </Link>

            <div className="hidden min-[860px]:block">
              <div className="flex items-center gap-1 text-[15px] leading-none font-semibold text-[#262626]">
                <span>Доставка пасты</span>
                <span className="text-[#efc11a]">Москва</span>
              </div>

              <div className="mt-[8px] flex items-center gap-3 text-[14px] font-semibold text-[#2a2a2a]">
                <div className="flex items-center gap-[6px]">
                  <Image
                    src="/yandex.png"
                    alt="Яндекс Еда"
                    width={16}
                    height={16}
                    className="h-4 w-4 object-contain"
                  />
                  <span className="leading-none">Яндекс еда</span>
                </div>

                <div className="flex items-center gap-[6px] leading-none">
                  <span>4.8</span>
                  <span className="text-[#efc11a]">★</span>
                </div>

                <div className="h-[4px] w-[4px] rounded-full bg-[#d83b52]" />

                <div className="flex items-center gap-[6px] leading-none">
                  <span className="text-[#2a2a2a]">Время доставки</span>
                  <span>• от 31 мин</span>
                </div>
              </div>
            </div>
          </div>


          <div className="hidden items-center gap-8 md:flex">
            <button
              type="button"
              className="flex h-[36px] items-center justify-center rounded-full bg-[#f3f3f5] px-8 text-[14px] font-semibold text-[#6d6d73] transition-all duration-300 hover:bg-[#ebebee] hover:text-[#4f4f55]"
            >
              Заказать звонок
            </button>

            <a
              href="tel:+74993918449"
              className="text-[18px] font-extrabold leading-none tracking-[0.01em] text-[#efc11a] transition-colors duration-300 hover:text-[#d8ac10]"
            >
              8 499 391-84-49
            </a>
          </div>
        </div>

        <nav className="pb-[14px]">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] font-semibold text-[#202020]">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="relative transition-colors duration-300 hover:text-[#efc11a] after:absolute after:left-0 after:top-full after:mt-[4px] after:h-[2px] after:w-0 after:bg-[#efc11a] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}