import { getProduct } from "@/api/products/endpoints";
import { ISingleProduct } from "@/api/products/types";
import Image from "next/image";
import { notFound } from "next/navigation";

export const instant = false;

async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let product: ISingleProduct | null = null;

  try {
    product = await getProduct(id);
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to get the product",
    );
  }

  if (!product) notFound();

  return (
    <main>
      <section className="flex flex-col md:grid md:grid-cols-2 mx-auto max-w-7xl items-center gap-8 px-6 py-20">
        {/* LEFT COLUMN */}
        <div className="w-full space-y-7 order-2 md:order-1">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600 dark:bg-blue-600 dark:text-white">
            Category: {product.category}
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white">
            {product.title}
          </h1>

          <div className="md:hidden relative w-full flex items-center justify-center my-4">
            <div className="absolute h-64 w-64 rounded-full bg-blue-200/60 dark:bg-black blur-3xl" />
            <Image
              src={product.image}
              alt={product.title}
              width={600}
              height={600}
              loading="eager"
              className="relative z-10 w-full max-w-xs object-contain"
            />
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-blue-600 dark:text-blue-400">
            Description:
          </h2>

          <p className="max-w-lg text-md font-semibold leading-relaxed text-slate-500 dark:text-white">
            {product.description}
          </p>

          <div className="pt-4">
            <div className="text-2xl font-bold tracking-tight text-blue-600 dark:text-blue-400">
              Price:
            </div>
            <p className=" mt-6 max-w-lg text-lg font-semibold leading-relaxed text-slate-500 dark:text-white">
              ${product.price}
            </p>
          </div>

          <div className="flex max-w-lg font-semibold text-lg leading-relaxed gap-3 text-slate-500 dark:text-white">
            <span>Counts: {product.rating.count}</span>
            <span>Ratings: {product.rating.rate}</span>
          </div>

          <div className="flex flex-wrap">
            <button className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-colors duration-300 hover:bg-blue-700">
              <strong>Add to Cart</strong>
            </button>
          </div>
        </div>

        <div className="hidden md:flex relative w-full items-center justify-center order-1 md:order-2">
          <div className="absolute h-80 w-80 rounded-full md:bg-blue-200/60 dark:md:bg-black blur-3xl" />
          <Image
            src={product.image}
            alt={product.title}
            width={600}
            height={600}
            loading="eager"
            className="relative z-10 w-full max-w-lg object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>
      </section>
    </main>
  );
}

export default ProductPage;
