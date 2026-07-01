import Card from "@/components/Card/Card";
import { Button } from "@/components/ui/button";
import { useWish } from "@/stores/useWishlistStore";
import { useShallow } from "zustand/react/shallow";

export default function Wishlist() {
  const { wishProducts, clear } = useWish(
    useShallow((state) => ({
      wishProducts: state.wishProducts,
      clear: state.clear,
    })),
  );

  return (
    <>
      <div className="intro w-full flex items-center text-center px-4 py-10 relative">
        <h1 className="capitalize text-xl sm:flex-1 sm:text-3xl md:text-5xl">
          your wishlist
        </h1>
        <Button
          onClick={() => clear()}
          className="capitalize absolute right-4 bg-[#dd5891] hover:bg-[#aa436f] hover:cursor-pointer text-xs sm:text-sm"
        >
          clear wishlist
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 px-4 pb-10">
        {wishProducts.map((product) => (
          <Card
            key={product.productId}
            productId={product.productId}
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
