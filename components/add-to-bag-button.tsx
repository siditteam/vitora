"use client";

import { useCart } from "./cart-context";

export function AddToBagButton({
  productTitle,
  className = "btn btn-primary"
}: {
  productTitle: string;
  className?: string;
}) {
  const { addItem } = useCart();

  return (
    <button
      className={className}
      type="button"
      onClick={() =>
        addItem({
          title: productTitle,
          option: "One-time purchase",
          quantity: 1
        })
      }
    >
      Add to bag
    </button>
  );
}
