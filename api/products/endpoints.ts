import axios from "axios";
import { IProduct, ISingleProduct } from "./types";

const api = "https://fakestoreapi.com";
export async function getProducts(): Promise<IProduct[]> {
  const { data } = await axios.get(`${api}/products`);
  return data;
}

export async function getProduct(id: string): Promise<ISingleProduct> {
  const { data } = await axios.get(`${api}/products/${id}`);
  return data;
}

export async function addToCart(productId: number) {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  if (res.status === 401) {
    throw new Error("Unathorized");
  }
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message ?? "Failed to add the product");
  }

  return res.json();
}
