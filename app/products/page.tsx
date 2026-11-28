import { getProducts } from "@/api/products/endpoints";
import { IProduct } from "@/api/products/types";
import Image from "next/image";
import Link from "next/link";

async function Products() {
  let products: IProduct[] = [];

  try {
    products = await getProducts();
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to get the products",
    );
  }

  return (
    <main className="min-h-screen bg-slate-200 dark:bg-black">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col my-5 overflow-hidden shadow-md rounded-2xl bg-white dark:bg-[#121212] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative aspect-square bg-gray-50 dark:bg-[#1a1a1a] p-5">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-contain p-15 transition-transform duration-300 group-hover:scale-105 dark:bg-[#121212]"
                />
              </div>

              <div className="flex flex-1 flex-col p-4 space-y-2">
                <h2 className="font-semibold text-gray-800 dark:text-[#E1E1E1] line-clamp-2">
                  {item.title}
                </h2>
                <div className="flex flex-row justify-between border-t border-gray-200 mt-auto pt-4">
                  <p className="text-lg font-bold text-gray-950 dark:text-[#E1E1E1]">
                    ${item.price.toFixed(2)}
                  </p>
                  <Link
                    href={`/products/${item.id}`}
                    className="rounded-xl bg-blue-600 px-3 py-1 font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
                  >
                    <strong>View details</strong>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Products;
