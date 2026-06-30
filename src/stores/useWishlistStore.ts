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

interface wishListStore {
  wishProducts: productObj[];
  totalItems: () => number;
  add: (product: productObj) => void;
  remove: (product: productObj) => void;
  clear: () => void;
  toggle: (product: productObj) => void;
  isInWish: (cardId: string) => boolean;
}

export const useWish = create<wishListStore>()(
  persist(
    (set, get) => ({
      wishProducts: [],
      totalItems() {
        return get().wishProducts.length;
      },
      add(product) {
        set((state) => {
          const exist = get().isInWish(product.cardId);
          if (exist) return state;

          return { wishProducts: [...state.wishProducts, product] };
        });
      },
      remove(product) {
        set((state) => {
          return {
            wishProducts: state.wishProducts.filter(
              (p: productObj) => p.cardId !== product.cardId,
            ),
          };
        });
      },
      clear() {
        set(() => {
          return { wishProducts: [] };
        });
      },
      toggle(product) {
        const exist = get().isInWish(product.cardId);

        exist ? get().remove(product) : get().add(product);
      },
      isInWish(cardId) {
        return get().wishProducts.some((p: productObj) => p.cardId === cardId);
      },
    }),
    {
      name: "wishStorage",
    },
  ),
);
