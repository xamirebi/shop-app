"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/api/products/endpoints";

export default function AddToCartButton({ productId }: { productId: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setError(null);
    setLoading(true);
    try {
      await addToCart(productId);
      router.refresh();
    } catch (err) {
      if (err instanceof Error && err.message === "Unathorized") {
        router.push("/login");
        return;
      }
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={loading}
        className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-colors duration-300 hover:bg-blue-700 disabled:opacity-60"
      >
        <strong>{loading ? "Adding…" : "Add to Cart"}</strong>
      </button>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}
