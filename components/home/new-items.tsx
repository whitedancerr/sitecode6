// components/home/new-items.tsx

import Image from "next/image";
import Link from "next/link";
import { db } from "@/db";
import { products } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function NewItems() {
  const newProducts = await db
    .select()
    .from(products)
    .where(eq(products.isNew, true))
    .orderBy(desc(products.id))
    .limit(4);

  return (
    <section id="new" className=" pt-[28px] pb-[36px]">
      <div className="mx-auto max-w-[1240px] px-4">
        <h2 className="text-[22px] font-extrabold leading-none text-[#1f1f1f]">
          Новинки
        </h2>

        <div className="mt-[34px] grid grid-cols-1 gap-x-[24px] gap-y-[18px] md:grid-cols-2 xl:grid-cols-4">
          {newProducts.map((product) => (
            <Link
              key={product.id}
              href="#catalog"
              className="group flex h-[79px] items-center rounded-[12px] bg-white px-[16px] shadow-[0_6px_18px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_26px_rgba(0,0,0,0.08)]"
            >
              <div className="relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full">
                <Image
                  src={`/${product.image}`}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="ml-[18px] min-w-0">
                <h3 className="truncate text-[16px] font-extrabold leading-[1.1] text-[#1f1f1f]">
                  {product.name}
                </h3>

                <p className="mt-[6px] text-[14px] font-extrabold leading-none text-[#efc11a]">
                  от {product.price} ₽
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}