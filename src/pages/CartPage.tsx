import Card from "@/components/Card/Card";
import { useCart } from "@/stores/useCartStore";

export default function CartPage() {
  const cartProducts = useCart((state) => state.cartProducts);

  return (
    <>
      <div className="intro w-full text-center px-4 py-10">
        <h1 className="capitalize text-5xl">your shopping cart</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 px-4 pb-10">
        {cartProducts.map((product) => (
          <Card
            cardId={product.cardId}
            imageAvif={product.imageAvif}
            imageWebp={product.imageWebp}
            productName={product.productName}
            description={product.description}
            price={product.price}
          />
        ))}
      </div>
    </>
  );
}
