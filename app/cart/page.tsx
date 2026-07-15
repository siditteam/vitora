import Link from "next/link";

export default function CartPage() {
  return (
    <section className="section">
      <div className="shell grid-2">
        <div>
          <p className="eyebrow">Cart</p>
          <h1 className="section-title">Your daily system.</h1>
          <p className="copy">
            Review your selected system in the bag, then continue when you are ready.
            Shipping options and delivery estimates are presented during checkout.
          </p>
        </div>
        <Link className="btn btn-primary" href="/shop">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
