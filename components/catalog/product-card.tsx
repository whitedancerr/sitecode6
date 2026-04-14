// components/catalog/product-card.tsx

import Image from "next/image";
import { Button } from "@/components/ui/button";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  isNew?: boolean;
};

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group mx-auto flex w-full max-w-[250px] flex-col">
      <div className="relative mx-auto h-[138px] w-[138px]">
        <Image
          src={`/${product.image}`}
          alt={product.name}
          fill
          sizes="138px"
          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {product.isNew && (
          <div className="absolute right-[-2px] top-[4px] rounded-full bg-[#f13030] px-[8px] py-[3px] text-[9px] font-extrabold leading-none text-white shadow-sm">
            NEW
          </div>
        )}
      </div>

      <div className="mt-[18px] flex min-h-[162px] flex-col">
        <h3 className="max-w-[185px] text-[19px] font-extrabold leading-[1.02] text-[#6b6b6b]">
          {product.name}
        </h3>

        <p className="mt-[10px] max-w-[190px] text-[11px] leading-[1.45] text-[#8a8a8a]">
          {product.description}
        </p>

        <div className="mt-[14px] flex items-center justify-between gap-3">
          <span className="whitespace-nowrap text-[16px] font-extrabold leading-none text-[#1f1f1f]">
            от {product.price} ₽
          </span>

          <Button className="h-[20px] rounded-[5px] bg-[#efc11a] px-[14px] text-[10px] font-semibold leading-none text-white shadow-none transition-all duration-300 hover:bg-[#ddb115]">
            В корзину
          </Button>
        </div>
      </div>
    </article>
  );
}