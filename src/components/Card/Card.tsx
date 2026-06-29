import "./Card.css";
import { useRef } from "react";
import { PiShoppingCartThin } from "react-icons/pi";
import { CiHeart } from "react-icons/ci";
import { useCart } from "@/stores/useCartStore";
import { useWish } from "@/stores/useWishlistStore";

interface CardProps {
  cardId: string;
  imageAvif?: string;
  imageWebp?: string;
  productName?: string;
  description?: string;
  price?: string;
}

const ZOOM = 10;
const LENS_SIZE = 65;

export default function Card({
  cardId = "",
  imageAvif = "",
  imageWebp = "",
  productName = "Product Name",
  description = "Short product description goes here.",
  price = "$0.00",
}: CardProps) {
  // Zoom Effect
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const lensImgRef = useRef<HTMLImageElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const lensEl = lensRef.current;
    const lensImg = lensImgRef.current;
    if (!lensEl || !lensImg) return;

    const rect = wrapperRef.current!.getBoundingClientRect();

    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    x = Math.max(LENS_SIZE / 2, Math.min(x, rect.width - LENS_SIZE / 50));
    y = Math.max(LENS_SIZE / 2, Math.min(y, rect.height - LENS_SIZE / 50));

    // // position the lens circle
    lensEl.style.display = "block";
    lensEl.style.left = `${x}px`;
    lensEl.style.top = `${y}px`;

    // // the inner img is ZOOM× bigger than the wrapper
    // // transform-origin pins the zoom to the cursor point
    const originX = (x / rect.width) * 100;
    const originY = (y / rect.height) * 100;
    lensImg.style.transformOrigin = `${originX}% ${originY}%`;
    lensImg.style.transform = `scale(${ZOOM})`;
  }

  function handleMouseLeave() {
    if (lensRef.current) lensRef.current.style.display = "none";
  }

  // Add To Cart/wishlist Logic
  const toggleCart = useCart((state) => state.toggle);
  const isInCart = useCart((state) => state.isInCart);
  const toggleWish = useWish((state) => state.toggle);
  const isInWish = useWish((state) => state.isInWish);

  function handleCart() {
    toggleCart({
      cardId: cardId,
      imageAvif: imageAvif,
      imageWebp: imageWebp,
      productName: productName,
      description: description,
      price: price,
    });
  }

  function handleWish() {
    toggleWish({
      cardId: cardId,
      imageAvif: imageAvif,
      imageWebp: imageWebp,
      productName: productName,
      description: description,
      price: price,
    });
  }

  return (
    <div id={cardId} className="card">
      <div
        className="card__image-wrapper"
        ref={wrapperRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <picture>
          <source srcSet={imageAvif} type="image/avif" />
          <img
            className="card__image"
            src={imageWebp}
            alt={productName}
            loading="lazy"
          />
        </picture>

        <div ref={lensRef} className="card__lens" style={{ display: "none" }}>
          <img
            ref={lensImgRef}
            src={imageWebp}
            alt=""
            aria-hidden="true"
            className="card__lens-img"
          />
        </div>

        <div className="card__actions">
          <button
            className="card__action-btn"
            onClick={handleWish}
            aria-label={isInWish(cardId) ? `Remove from cart` : `Add to cart`}
          >
            <CiHeart />
          </button>
          <button
            className="card__action-btn"
            onClick={handleCart}
            aria-label={isInCart(cardId) ? `Remove from cart` : `Add to cart`}
          >
            <PiShoppingCartThin />
          </button>
        </div>
      </div>

      <div className="card__body">
        <p className="card__name">{productName}</p>
        <p className="card__price">{price}</p>
        <p className="card__desc">{description}</p>
      </div>
    </div>
  );
}
