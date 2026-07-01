import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductObj } from "@/types/types";

interface CartStore {
  cartProducts: ProductObj[];
  totalItems: () => number;
  add: (product: ProductObj) => void;
  remove: (product: ProductObj) => void;
  clear: () => void;
  toggle: (product: ProductObj) => void;
  isInCart: (productId: string) => boolean;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      cartProducts: [],
      totalItems(): number {
        return get().cartProducts.length;
      },
      add: (product: ProductObj) => {
        set((state) => {
          const exists: boolean = get().isInCart(product.productId);
          if (exists) return state;

          return { cartProducts: [...state.cartProducts, product] };
        });
      },
      remove: (product: ProductObj) => {
        set((state) => {
          return {
            cartProducts: state.cartProducts.filter(
              (p: ProductObj) => p.productId !== product.productId,
            ),
          };
        });
      },
      clear: () => {
        set(() => {
          return { cartProducts: [] };
        });
      },
      toggle: (product: ProductObj) => {
        const exists: boolean = get().isInCart(product.productId);

        exists ? get().remove(product) : get().add(product);
      },
      isInCart: (productId: string): boolean => {
        return get().cartProducts.some((p: ProductObj) => p.productId === productId);
      },
    }),
    { name: "cartStorage" },
  ),
);
