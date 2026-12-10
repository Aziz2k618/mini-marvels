import {
  ArrowRight,
  ArrowUpRight,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  UserRound,
  UserPlus,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./MyAccount.css";

function MyAccount() {
  const storeUrl = import.meta.env.VITE_WOOCOMMERCE_URL?.trim().replace(/\/$/, "");
  const accountUrl = storeUrl ? `${storeUrl}/my-account/` : null;

  const accountActions = [
    {
      icon: Package,
      title: "Your orders",
      description: "Review previous purchases, order status and order details.",
      href: accountUrl ? `${accountUrl}orders/` : null,
      action: "View orders",
    },
    {
      icon: MapPin,
      title: "Addresses",
      description: "Manage the billing and delivery addresses saved to your account.",
      href: accountUrl ? `${accountUrl}edit-address/` : null,
      action: "Manage addresses",
    },
    {
      icon: UserRound,
      title: "Account details",
      description: "Update your name, email address and account information.",
      href: accountUrl ? `${accountUrl}edit-account/` : null,
      action: "Edit details",
    },
    {
      icon: KeyRound,
      title: "Password help",
      description: "Recover access if you have forgotten your password.",
      href: accountUrl ? `${accountUrl}lost-password/` : null,
      action: "Reset password",
    },
    {
      icon: LogOut,
      title: "Sign out",
      description: "Securely end your customer account session on this device.",
      href: accountUrl ? `${accountUrl}customer-logout/` : null,
      action: "Sign out",
    },
  ];

  return (
    <main className="my-account-page">
      <section className="my-account-hero" data-reveal>
        <div className="my-account-hero-copy">
          <span className="my-account-eyebrow">THE MINI MARVELS ACCOUNT</span>
          <h1>Your little corner<br />of <em>Mini Marvels.</em></h1>
          <p>Sign in to keep track of your orders, save your delivery details and make your next stationery order a little easier.</p>
          <div className="my-account-primary-actions">
            {accountUrl ? (
              <>
                <a className="my-account-button my-account-button-primary" href={accountUrl}>
                  Sign in <ArrowRight size={16} />
                </a>
                <a className="my-account-button my-account-button-secondary" href={accountUrl}>
                  <UserPlus size={16} /> Create an account
                </a>
              </>
            ) : (
              <p className="my-account-setup-note">Connect the WooCommerce store URL to enable account access.</p>
            )}
          </div>
          <span className="my-account-guest-note">Just browsing? No account is needed to shop or place a guest order.</span>
        </div>
        <div className="my-account-hero-art" aria-hidden="true">
          <span className="my-account-art-circle" />
          <span className="my-account-art-card"><UserRound size={44} strokeWidth={1.25} /></span>
          <span className="my-account-art-spark">✳</span>
          <span className="my-account-art-caption">Your orders. Your details. All in one place.</span>
        </div>
      </section>

      <section className="my-account-tools" data-reveal>
        <div className="my-account-section-heading">
          <div>
            <span className="my-account-eyebrow">ACCOUNT TOOLS</span>
            <h2>Everything in <em>one place.</em></h2>
          </div>
          <p>Choose what you'd like to manage. You'll securely continue to the Mini Marvels store account.</p>
        </div>

        <div className="my-account-grid">
          {accountActions.map(({ icon: Icon, title, description, href, action }) => (
            <article className="my-account-tool-card" key={title}>
              <span className="my-account-tool-icon"><Icon size={20} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              {href ? (
                <a href={href} className="my-account-tool-link">{action} <ArrowUpRight size={15} /></a>
              ) : (
                <span className="my-account-tool-disabled">Store connection required</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="my-account-help" data-reveal>
        <div>
          <span className="my-account-eyebrow">NEED A HAND?</span>
          <h2>We're happy to help.</h2>
          <p>Questions about an order or need help with your account? Get in touch with our team.</p>
        </div>
        <Link to="/contact" className="my-account-help-link">Contact us <ArrowRight size={16} /></Link>
      </section>

      <p className="my-account-security-note">
        Your sign-in, password and customer information are securely managed by WooCommerce. Account creation is available when registration is enabled in the store settings.
      </p>
    </main>
  );
}

export default MyAccount;
