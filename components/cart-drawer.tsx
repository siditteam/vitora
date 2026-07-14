"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "./cart-context";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity } = useCart();

  useEffect(() => {
    document.body.classList.toggle("drawer-open", isOpen);
    return () => document.body.classList.remove("drawer-open");
  }, [isOpen]);

  return (
    <div aria-hidden={!isOpen} className={`cart-shell ${isOpen ? "is-open" : ""}`}>
      <button className="cart-backdrop" onClick={closeCart} aria-label="Close cart" />
      <aside className="cart-panel" aria-label="Shopping cart" aria-modal="true" role="dialog">
        <div className="cart-head">
          <p className="eyebrow">Bag</p>
          <button className="icon-button" onClick={closeCart} aria-label="Close cart">
            ×
          </button>
        </div>
        {items.length === 0 ? (
          <div className="empty-state">
            <h2>Your bag is quiet.</h2>
            <p className="copy">
              Vitora Ready can be added from the product page. Checkout connects to
              Shopify once credentials and product data are verified.
            </p>
            <Link className="btn btn-primary" href="/products/vitora-ready" onClick={closeCart}>
              Shop Vitora Ready
            </Link>
          </div>
        ) : (
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={`${item.title}-${item.option}`}>
                <div>
                  <strong>{item.title}</strong>
                  <p className="mono">{item.option}</p>
                </div>
                <label>
                  <span className="sr-only">Quantity for {item.title}</span>
                  <input
                    min="0"
                    type="number"
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(item.title, Number(event.currentTarget.value))
                    }
                  />
                </label>
              </div>
            ))}
            <p className="placeholder-note copy">
              Checkout handoff is intentionally disabled until Shopify product IDs,
              pricing, tax and shipping configuration are verified.
            </p>
            <Link className="btn btn-dark" href="/cart" onClick={closeCart}>
              View cart
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
