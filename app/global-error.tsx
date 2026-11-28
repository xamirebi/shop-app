"use client";

import Image from "next/image";
import Link from "next/link";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center dark:bg-black">
          <div className="mb-6 rounded-full p-5 text-4xl">
            <Image
              src="/hugeicons-no-internet.svg"
              alt="No internet"
              width={100}
              height={100}
              loading="eager"
              className="w-full object-contain"
            />
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            Something went wrong!
          </h1>

          <p className="mt-4 max-w-md text-slate-500 dark:text-white">
            We couldn&apos;t load this page. Please try again or return to our
            homepage.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => reset()}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Try Again
            </button>

            <Link
              href="/"
              className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-gray-900"
            >
              Back to Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
