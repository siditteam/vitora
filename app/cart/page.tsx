import Link from "next/link";

export default function CartPage() {
  return (
    <section className="section">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">Cart</p>
          <h1 className="section-title">Cart foundation.</h1>
          <p className="copy">
            The cart drawer stores prototype items locally. Shopify checkout handoff is
            intentionally blocked until verified product variants, pricing, tax,
            subscription and fulfilment rules are available.
          </p>
        </div>
        <Link className="btn btn-primary" href="/products/vitora-ready">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
