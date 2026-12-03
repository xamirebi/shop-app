import { getProducts } from "@/api/products/endpoints";
import { IProduct } from "@/api/products/types";
import ProductTabs from "../components/ProductTabs";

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
    <main className="min-h-screen transition-all p-5 bg-slate-200 dark:bg-black">
      <ProductTabs products={products}/>
    </main>
  );
}

export default Products;
