import { create } from "zustand";
import { persist } from "zustand/middleware";

interface productObj {
  cardId: string;
  imageAvif?: string;
  imageWebp?: string;
  productName?: string;
  description?: string;
  price?: string;
}

interface cartStore {
  cartProducts: productObj[];
  totalItems: () => number;
  add: (product: productObj) => void;
  remove: (product: productObj) => void;
  clear: () => void;
  toggle: (product: productObj) => void;
  isInCart: (cardId: string) => boolean;
}

export const useCart = create<cartStore>()(
  persist(
    (set, get) => ({
      cartProducts: [],
      totalItems: () => {
        return get().cartProducts.length;
      },
      add: (product: productObj) => {
        set((state) => {
          const exists: boolean = get().isInCart(product.cardId);
          if (exists) return state;

          return { cartProducts: [...state.cartProducts, product] };
        });
      },
      remove: (product: productObj) => {
        set((state) => {
          return {
            cartProducts: state.cartProducts.filter(
              (p: productObj) => p.cardId !== product.cardId,
            ),
          };
        });
      },
      clear: () => {
        set(() => {
          return { cartProducts: [] };
        });
      },
      toggle: (product: productObj) => {
        const exists: boolean = get().isInCart(product.cardId);

        exists ? get().remove(product) : get().add(product);
      },
      isInCart: (cardId): boolean => {
        return get().cartProducts.some((p: productObj) => p.cardId === cardId);
      },
    }),
    { name: "cartStorage" },
  ),
);
