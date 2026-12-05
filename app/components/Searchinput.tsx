"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

function SearchProduct() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const handlesearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("query", value);
    } else {
      params.delete("query");
    }
    router.replace(`${pathname}?${params.toString()}`);
  };
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="relative">
        <input
          type="search"
          className="w-full h-12 rounded-xl border border-gray-300 bg-white pl-12 pr-24 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:bg-[#121212] dark:text-white dark:border-gray-700"
          placeholder="Search products..."
          defaultValue={searchParams.get("query") ?? ""}
          onChange={(e) => handlesearch(e.target.value)}
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <button className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchProduct;
