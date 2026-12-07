import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function formatPrice(value) {
  return `Rs. ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 }).format(value || 0)}`;
}

function Cart() {
  const { items, cartCount, subtotal, updateQuantity, removeFromCart, clearCart, isEmpty } = useCart();
  const hasUnavailableItems = items.some((item) => item.stockStatus === "out-of-stock");

  return (
    <main className="cart-page">
      <header className="cart-page-header" data-reveal="left">
        <span>YOUR SELECTION</span>
        <h1>Shopping <em>Bag.</em></h1>
        <p>Your selected pieces, all in one place.</p>
      </header>

      {isEmpty ? (
        <section className="cart-empty" data-reveal>
          <span className="cart-empty-icon"><ShoppingBag size={29} /></span>
          <h2>Your bag is empty.</h2>
          <p>Find something lovely for your next project.</p>
          <Link to="/shop" className="cart-primary-link">Explore the Shop <ArrowRight size={16} /></Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-panel" data-reveal>
            <div className="cart-items-heading">
              <div>
                <h2>Your items</h2>
                <span>{cartCount} {cartCount === 1 ? "item" : "items"}</span>
              </div>
              <button type="button" className="cart-clear-button" onClick={clearCart}>Clear bag</button>
            </div>

            <div className="cart-item-list">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <Link to={item.link} className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className="cart-item-details">
                    <div className="cart-item-topline">
                      <div>
                        <span className="cart-item-category">{item.category}</span>
                        <h3><Link to={item.link}>{item.name}</Link></h3>
                      </div>
                      <button type="button" className="cart-remove-button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}>
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <div className="cart-item-bottom">
                      <div className="cart-quantity-control" aria-label={`Quantity for ${item.name}`}>
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={14} /></button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" disabled={item.stockStatus === "out-of-stock"}><Plus size={14} /></button>
                      </div>
                      <div className="cart-item-prices">
                        {item.pricing.isOnSale && <del>{formatPrice(item.pricing.regularPrice)}</del>}
                        <strong>{formatPrice(item.lineTotal)}</strong>
                      </div>
                    </div>
                    {item.stockStatus === "out-of-stock" && (
                      <p className="cart-stock-warning">This item is currently marked out of stock.</p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <Link to="/shop" className="cart-continue-link"><ArrowLeft size={15} /> Continue shopping</Link>
          </section>

          <aside className="cart-summary" data-reveal="fade">
            <span className="cart-summary-eyebrow">ORDER SUMMARY</span>
            <h2>Bag summary</h2>
            <div className="cart-summary-row">
              <span>Subtotal ({cartCount} items)</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div className="cart-summary-row cart-summary-muted">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="cart-summary-total">
              <span>Estimated total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <p className="cart-summary-note">
              {hasUnavailableItems
                ? "Remove unavailable items to continue."
                : "Delivery is confirmed at checkout."}
            </p>
            {hasUnavailableItems ? (
              <button type="button" className="cart-checkout-button is-disabled" disabled>
                Remove unavailable items to continue
              </button>
            ) : (
              <Link to="/checkout" className="cart-checkout-button">Continue to checkout <ArrowRight size={17} /></Link>
            )}
            <div className="cart-security-note"><ShoppingBag size={15} /> Your bag is saved on this device.</div>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
