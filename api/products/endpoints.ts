import axios from "axios";
export async function getProducts() {
  "use cache";
  const { data } = await axios.get("https://fakestoreapi.com/products");
  return data;
}
