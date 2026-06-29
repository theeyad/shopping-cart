import "./Navbar.css";
import { Link } from "react-router";
import { PiShoppingCartThin } from "react-icons/pi";
import { CiHeart } from "react-icons/ci";
import { useCart } from "@/stores/useCartStore";
import { useWish } from "@/stores/useWishlistStore";

export default function Navbar() {
  let cartContent: number = useCart((state) => state.totalItems());
  let wishContent: number = useWish((state) => state.totalItems());

  return (
    <div className="nav min-h-18 flex items-center justify-between px-4">
      <div className="logo">
        <Link to={"/products"}>
          <img className="w-14" src="/market-store.svg" alt="store logo" />
        </Link>
      </div>
      <ul className="navs flex gap-2.5">
        <li className="cartIcon relative" data-cart-content={cartContent}>
          <Link to={"/cart"}>
            <PiShoppingCartThin size={32} />
          </Link>
        </li>
        <li className="wishIcon relative" data-wish-content={wishContent}>
          <Link to={"/wishlist"}>
            <CiHeart size={32} />
          </Link>
        </li>
      </ul>
    </div>
  );
}
