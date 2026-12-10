import { ArrowUpRight, KeyRound, MapPin, Package, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import "./MyAccount.css";

function MyAccount() {
  const storeUrl = import.meta.env.VITE_WOOCOMMERCE_URL?.trim();
  const accountUrl = storeUrl ? `${storeUrl.endsWith("/") ? storeUrl.slice(0, -1) : storeUrl}/my-account/` : null;

  return (
    <main className="my-account-page">
      <section className="my-account-card" data-reveal>
        <span className="my-account-icon"><UserRound size={27} /></span>
        <span className="my-account-eyebrow">MINI MARVELS CUSTOMER ACCOUNT</span>
        <h1>Welcome to your <em>account.</em></h1>
        <p>Sign in or create an account through our secure WooCommerce customer portal. Your details and orders stay connected to the store.</p>

        <div className="my-account-features">
          <div><KeyRound size={18} /><span>Secure sign in and account registration</span></div>
          <div><MapPin size={18} /><span>Manage billing and delivery addresses</span></div>
          <div><Package size={18} /><span>View previous orders and order status</span></div>
        </div>

        {accountUrl ? (
          <a className="my-account-link" href={accountUrl}>
            Open my account <ArrowUpRight size={16} />
          </a>
        ) : (
          <p className="my-account-note">Connect the WooCommerce store URL to enable customer account access.</p>
        )}

        <p className="my-account-note">Account sign-in, registration and order history are managed by WooCommerce—not stored in this React app.</p>
        <Link to="/shop" className="my-account-shop-link">Continue shopping</Link>
      </section>
    </main>
  );
}

export default MyAccount;
