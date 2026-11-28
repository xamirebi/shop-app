import Image from "next/image";
import Link from "next/link";

function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div className="space-y-7">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600 dark:bg-blue-600 dark:text-white">
            New Collection
          </span>
          <h1 className="text-5xl font-extrabold text-slate-900 md:text-6xl dark:text-white">
            NOVA
          </h1>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
            Discover Products
            <span className="block text-blue-600 dark:text-blue-400">
              You&apos;ll Love
            </span>
          </h2>

          <p className="max-w-lg text-lg leading-relaxed text-slate-500 dark:text-white">
            Shop the latest tech, fashion, and lifestyle essentials with great
            deals and fast delivery.
          </p>

          <div className="flex flex-wrap">
            <Link
              href="/products"
              className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
            >
              <strong>Shop Now →</strong>
            </Link>

            {/* <Link
              href="/products"
              className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-800 transition-colors duration-300 hover:bg-slate-100"
            >
              Browse Categories
            </Link> */}
          </div>

          <ul className="flex flex-wrap list-disc pl-5 gap-15 pt-5 text-sm text-slate-600 justify-center sm:justify-start dark:text-white">
            <li>Fast Delivery</li>
            <li>Secure Payment</li>
            <li>Easy Returns</li>
          </ul>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full md:bg-blue-200/60 dark:md:bg-black blur-3xl" />

          <Image
            src="/hero-headphones1.png"
            alt="Premium wireless headphones"
            width={600}
            height={600}
            loading="eager"
            className="hidden md:block relative z-10 w-full max-w-lg object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>
      </section>
    </main>
  );
}
export default Home;
