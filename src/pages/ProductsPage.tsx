import { products } from "@/data/products";
import type { Product } from "@/data/products";
import Card from "@/components/Card/Card";

export default function ProductsPage() {
  return (
    <>
      <div className="intro w-full text-center px-4 py-10">
        <h1 className="capitalize text-5xl">welcome to our store</h1>
        <p className="capitalize text-2xl mt-2">all your needs in one place.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 px-4 pb-10">
        {products.map((p: Product) => (
          <Card
            key={p.productId}
            productId={p.productId}
            imageAvif={p.imageAvif}
            imageWebp={p.imageWebp}
            productName={p.productName}
            description={p.description}
            price={p.price}
          />
        ))}
      </div>
    </>
  );
}
