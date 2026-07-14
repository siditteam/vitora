"use client";

import Image from "next/image";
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
      setError("Choose at least one unit to add Vitora Ready to your bag.");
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
    <aside className="purchase-panel" aria-label="Purchase Vitora Ready">
      <p className="eyebrow">{product.system}</p>
      <h1>{product.title}</h1>
      <Image
        className="formula-badge"
        src="/brand/vitora-badge-extracts.png"
        alt="13 Ayurvedic Extracts + Swarn Bhasm"
        width={348}
        height={130}
      />
      <p className="copy">{product.subtitle}</p>
      <div className="purchase-meta">
        <span>{product.price}</span>
        <span>{product.currency}</span>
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
            {!entry.verified ? <em>Needs verification</em> : null}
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
        <p>Shipping: [FINAL SHIPPING SUMMARY]</p>
        <p>Returns: [FINAL RETURNS SUMMARY]</p>
        <p>Secure checkout: Shopify handoff pending credentials.</p>
      </div>
    </aside>
  );
}
