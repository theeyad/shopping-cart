import "./Navbar.css";
import { Link } from "react-router";
import { PiShoppingCartThin } from "react-icons/pi";
import { CiHeart } from "react-icons/ci";

export default function Navbar() {
  let cartContent: number = 0;
  let whishContent: number = 0;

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
        <li className="wishIcon relative" data-whish-content={whishContent}>
          <Link to={"/whishlist"}>
            <CiHeart size={32} />
          </Link>
        </li>
      </ul>
    </div>
  );
}
