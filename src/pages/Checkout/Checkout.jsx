import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, LockKeyhole, ShoppingBag } from "lucide-react";
import "./Checkout.css";

function Checkout() {
  return (
    <main className="checkout-page">
      <section className="checkout-message" data-reveal>
        <span className="checkout-icon"><LockKeyhole size={27} /></span>
        <span className="checkout-eyebrow">SECURE CHECKOUT</span>
        <h1>Checkout is coming <em>next.</em></h1>
        <p>Your bag is ready. Secure checkout will open here once the store connection is live.</p>
        <div className="checkout-promise">
          <div><CreditCard size={17} /><span>Secure checkout through WooCommerce</span></div>
          <div><ShoppingBag size={17} /><span>Order saved in the store dashboard</span></div>
        </div>
        <p className="checkout-note">Checkout is being prepared.</p>
        <div className="checkout-actions">
          <Link to="/cart" className="checkout-secondary"><ArrowLeft size={15} /> Return to bag</Link>
          <Link to="/shop" className="checkout-primary">Continue shopping</Link>
        </div>
      </section>
    </main>
  );
}

export default Checkout;
