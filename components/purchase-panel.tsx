"use client";

import { useState } from "react";
import type { Product } from "@/data/types";
import { useCart } from "./cart-context";

export function PurchasePanel({ product }: { product: Product }) {
  const [option, setOption] = useState(product.subscriptionOptions[0]?.id ?? "one-time");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const selected = product.subscriptionOptions.find((entry) => entry.id === option);

  function addToBag() {
    if (quantity < 1) {
      setError(`Choose at least one unit to add ${product.title} to your bag.`);
      return;
    }
    setError("");
    addItem({
      title: product.title,
      option: selected?.label ?? "One-time purchase",
      quantity
    });
  }

  return (
    <aside className="purchase-panel" aria-label={`Purchase ${product.title}`}>
      <p className="eyebrow">{product.system}</p>
      <h1>{product.title}</h1>
      <p className="copy">{product.subtitle}</p>
      <div className="purchase-meta">
        <span>{product.status}</span>
        {product.price ? <span>{product.price}</span> : null}
        {product.currency ? <span>{product.currency}</span> : null}
        <span>{product.size}</span>
        <span>{product.routineLength}</span>
      </div>
      <fieldset className="purchase-options">
        <legend>Purchase option</legend>
        {product.subscriptionOptions.map((entry) => (
          <label key={entry.id} className="purchase-option">
            <input
              type="radio"
              name="purchase-option"
              checked={option === entry.id}
              onChange={() => setOption(entry.id)}
            />
            <span>
              <strong>{entry.label}</strong>
              <small>{entry.summary}</small>
            </span>
            <em>{entry.cadence}</em>
          </label>
        ))}
      </fieldset>
      <label className="quantity">
        Quantity
        <input
          min="1"
          type="number"
          value={quantity}
          onChange={(event) => setQuantity(Number(event.currentTarget.value))}
        />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-primary add-button" onClick={addToBag}>
        Add to bag
      </button>
      <div className="reassurance">
        <p>30 capsules · built for a consistent daily routine</p>
        <p>Shipping options and delivery estimates are shown at checkout</p>
        <p>Questions before ordering? Our support team is here to help</p>
      </div>
    </aside>
  );
}
