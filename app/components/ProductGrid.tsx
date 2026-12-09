import Image from "next/image";
import Link from "next/link";
import SearchProduct from "./Searchinput";
import { IProduct } from "@/api/products/types";
import Categories from "./Categories";

interface Props {
  products: IProduct[];
  searchParams: Promise<{ query?: string; category?: string }>;
}
async function ProductGrid({ products, searchParams }: Props) {
  const { query = "" } = await searchParams;
  const { category = "all" } = await searchParams;
  const filteredProdcuts = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchSearch && matchCategory;
  });
  return (
    <div className="container mx-auto mt-1">
      <SearchProduct />
      <Categories products={products} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProdcuts.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#121212] dark:ring-white/10"
          >
            <div className="relative aspect-square transition-all overflow-hidden bg-gray-50 dark:bg-[#1a1a1a]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 25vw"
                className="object-contain p-8 transition-all duration-500 ease-out group-hover:scale-110"
              />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
              <h2 className="line-clamp-2 text-sm font-medium text-gray-700 dark:text-[#E1E1E1]">
                {item.title}
              </h2>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-white/10">
                <p className="text-lg font-bold text-gray-950 dark:text-[#E1E1E1]">
                  ${item.price.toFixed(2)}
                </p>
                <Link
                  href={`/products/${item.id}`}
                  className="rounded-xl bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
                >
                  View details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
