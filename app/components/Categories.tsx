"use client";

import { IProduct } from "@/api/products/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

function Categories({ products }: { products: IProduct[] }) {
  const categories = useMemo(() => {
    return ["all", ...new Set(products.map((p) => p.category))];
  }, [products]);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("category") || "all";
  const handleCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.replace(`${pathname}?${params.toString()}`);
  };
  return (
    <div className="flex items-center gap-2 sm:justify-center sm:gap-4 h-15 overflow-x-auto scrollbar-none px-1 -mx-1">
      {categories.map((category) => {
        const isActive = activeCat === category;
        return (
          <button
            key={category}
            onClick={() => handleCategory(category)}
            className={`shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium border border-gray-300 rounded-xl shadow-sm transition-all duration-200 text-gray-900 dark:text-white dark:border-gray-700
          ${
            isActive
              ? "translate-y-0.5 bg-gray-200 dark:bg-blue-700"
              : "bg-white hover:bg-gray-200 dark:bg-[#121212] dark:hover:bg-blue-700"
          }
        `}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default Categories;
