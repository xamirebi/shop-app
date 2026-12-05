import ProductGrid from "../components/ProductGrid";
import { getProducts } from "@/api/products/endpoints";
import { IProduct } from "@/api/products/types";
interface Props {
  searchParams: Promise<{ query?: string }>;
}
async function Products({ searchParams }: Props) {
  const { query = "" } = await searchParams;
  let products: IProduct[] = [];
  try {
    products = await getProducts();
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to get the products",
    );
  }
  const filteredProdcuts = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <main className="min-h-screen transition-all p-5 bg-slate-200 dark:bg-black">
      <ProductGrid filteredProdcuts={filteredProdcuts} />
    </main>
  );
}

export default Products;
