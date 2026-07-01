import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductObj } from "@/types/types";


interface WishlistStore {
  wishProducts: ProductObj[];
  totalItems: () => number;
  add: (product: ProductObj) => void;
  remove: (product: ProductObj) => void;
  clear: () => void;
  toggle: (product: ProductObj) => void;
  isInWish: (productId: string) => boolean;
}

export const useWish = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishProducts: [],
      totalItems(): number {
        return get().wishProducts.length;
      },
      add(product: ProductObj) {
        set((state) => {
          const exist = get().isInWish(product.productId);
          if (exist) return state;

          return { wishProducts: [...state.wishProducts, product] };
        });
      },
      remove(product: ProductObj) {
        set((state) => {
          return {
            wishProducts: state.wishProducts.filter(
              (p: ProductObj) => p.productId !== product.productId,
            ),
          };
        });
      },
      clear() {
        set(() => {
          return { wishProducts: [] };
        });
      },
      toggle(product: ProductObj) {
        const exist = get().isInWish(product.productId);

        exist ? get().remove(product) : get().add(product);
      },
      isInWish(productId: string): boolean {
        return get().wishProducts.some((p: ProductObj) => p.productId === productId);
      },
    }),
    {
      name: "wishStorage",
    },
  ),
);
