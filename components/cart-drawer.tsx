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
              Choose Vitora Ready for men&apos;s daily vitality or Daily Core for
              unisex everyday balance and resilience.
            </p>
            <Link className="btn btn-primary" href="/shop" onClick={closeCart}>
              Explore both systems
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
            <Link className="btn btn-dark" href="/cart" onClick={closeCart}>
              Review your bag
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
