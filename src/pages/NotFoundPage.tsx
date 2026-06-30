import "./NotFoundPage.css";
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="not-found px-4">
      <div className="animation w-full min-h-full">
        <img
          src="/404Error-bro.svg"
          className="w-full h-full"
          alt="not found"
        />
      </div>
      <Link
        className="text-lg self-end"
        to={"https://storyset.com/web"}
        target="_blank"
      >
        Web illustrations by Storyset
      </Link>
    </div>
  );
}
