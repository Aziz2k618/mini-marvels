import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Package, UserRound } from "lucide-react";
import "./MyAccount.css";

function MyAccount() {
  return (
    <main className="my-account-page">
      <section className="my-account-card" data-reveal>
        <span className="my-account-icon"><UserRound size={27} /></span>
        <span className="my-account-eyebrow">CUSTOMER ACCOUNT</span>
        <h1>Your account, <em>your way.</em></h1>
        <p>Your WooCommerce account will keep your details, delivery addresses and orders together.</p>
        <div className="my-account-features">
          <div><UserRound size={18} /><span>Secure customer login and registration</span></div>
          <div><MapPin size={18} /><span>Saved billing and delivery addresses</span></div>
          <div><Package size={18} /><span>Order history and status updates</span></div>
        </div>
        <p className="my-account-note">Account access will be available when the store is connected.</p>
        <Link to="/shop" className="my-account-link">Continue shopping <ArrowRight size={16} /></Link>
      </section>
    </main>
  );
}

export default MyAccount;
