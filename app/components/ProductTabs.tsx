"use client";
import React, { useMemo } from "react";
import { IProduct } from "@/api/products/types";
import { useState } from "react";
import ProductGrid from "./ProductGrid";
function ProductTabs({ products }: { products: IProduct[] }) {
  const [category, setCategory] = useState<string>("all");
  const categories = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category))],
    [products],
  );
  const filter = useMemo(
    () =>
      category === "all"
        ? products
        : products.filter((p) => p.category === category),
    [products, category],
  );
  return (
    <>
      <div className="grid grid-cols-2 sm:flex gap-3 sm:gap-4 items-center justify-center overflow-auto">
        {categories.map((cat) => (
          <button
            onClick={() => setCategory(cat)}
            key={cat}
            className={`px-4 border py-1 dark:border-transparent rounded-full text-sm transition-all hover:scale-95  ${
              category === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-800 dark:text-gray-20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <ProductGrid products={filter}/>
    </>
  );
}

export default ProductTabs;
