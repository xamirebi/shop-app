import axios from "axios";
import { ISingleProduct } from "./types";
const api = "https://fakestoreapi.com";
export async function getProducts() {
  "use cache";
  const { data } = await axios.get(`${api}/products`);
  return data;
}
export async function getProduct(id: string): Promise<ISingleProduct> {
  "use cache";
  const { data } = await axios.get(`${api}/products/${id}`);
  return data;
}
