import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, MapPin, PackageCheck, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { isWooStoreConfigured } from "../../services/wooStoreApi";
import { placeWooCashOnDeliveryOrder, selectWooShippingRate, updateWooCheckoutCustomer } from "../../services/wooCheckoutApi";
import "./Checkout.css";

const EMPTY_ADDRESS = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  address_1: "",
  address_2: "",
  city: "",
  state: "",
  postcode: "",
};

function formatPrice(value, minorUnit = 2) {
  const amount = Number(value || 0) / 10 ** Number(minorUnit || 0);
  return `Rs. ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 }).format(amount)}`;
}

function getShippingOptions(cart) {
  return (cart?.shipping_rates || []).flatMap((group) => {
    const rates = group.shipping_rates || [];
    // Present one standard delivery choice per package. Prefer WooCommerce's
    // selected rate; otherwise use the first rate configured for that zone.
    const rate = rates.find((option) => option.selected) || rates[0];
    return rate
      ? [{ ...rate, packageId: group.package_id, packageName: group.name }]
      : [];
  });
}

function Checkout() {
  const { items, isLoading, refreshCart } = useCart();
  const [address, setAddress] = useState(EMPTY_ADDRESS);
  const [customerNote, setCustomerNote] = useState("");
  const [cart, setCart] = useState(null);
  const [selectedRates, setSelectedRates] = useState({});
  const [step, setStep] = useState("details");
  const [isWorking, setIsWorking] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const shippingOptions = useMemo(() => getShippingOptions(cart), [cart]);
  const shippingGroups = cart?.shipping_rates || [];
  const currencyMinorUnit = Number(cart?.totals?.currency_minor_unit ?? 2);
  const totalPrice = cart?.totals?.total_price;
  const codAvailable = Array.isArray(cart?.payment_methods) && cart.payment_methods.includes("cod");
  const needsShipping = cart?.needs_shipping !== false;

  const updateField = (event) => {
    const { name, value } = event.target;
    setAddress((current) => ({ ...current, [name]: value }));
  };

  const handleAddressSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsWorking(true);
    try {
      const nextCart = await updateWooCheckoutCustomer(address);
      setCart(nextCart);
      const nextSelections = {};
      (nextCart.shipping_rates || []).forEach((group) => {
        const options = group.shipping_rates || [];
        const selected = options.find((rate) => rate.selected) || options[0];
        if (selected) nextSelections[group.package_id] = selected.rate_id;
      });
      setSelectedRates(nextSelections);
      setStep("delivery");
    } catch (requestError) {
      setError(requestError.message || "We could not calculate delivery for this address.");
    } finally {
      setIsWorking(false);
    }
  };

  const handlePlaceOrder = async () => {
    setError("");
    setIsWorking(true);
    try {
      if (!codAvailable) {
        throw new Error("Cash on delivery is not enabled in the store yet. Please contact the store owner.");
      }

      let currentCart = cart;
      if (needsShipping) {
        for (const group of shippingGroups) {
          const rateId = selectedRates[group.package_id];
          if (!rateId) throw new Error("Please select a delivery option before placing your order.");
          currentCart = await selectWooShippingRate(group.package_id, rateId);
        }
      }

      const result = await placeWooCashOnDeliveryOrder({
        address,
        customerNote,
        cart: currentCart,
      });
      setOrder(result);
      setStep("complete");
      await refreshCart();
    } catch (requestError) {
      setError(requestError.message || "Your order could not be placed. Please review your details and try again.");
    } finally {
      setIsWorking(false);
    }
  };

  if (!isWooStoreConfigured()) {
    return (
      <main className="checkout-page">
        <section className="checkout-message">
          <span className="checkout-icon"><LockKeyhole size={27} /></span>
          <span className="checkout-eyebrow">STORE CONNECTION REQUIRED</span>
          <h1>Checkout needs a <em>store connection.</em></h1>
          <p>Configure the WooCommerce store URL to enable secure checkout and order creation.</p>
          <Link to="/cart" className="checkout-secondary"><ArrowLeft size={15} /> Return to bag</Link>
        </section>
      </main>
    );
  }

  if (order) {
    return (
      <main className="checkout-page">
        <section className="checkout-message checkout-success" data-reveal>
          <span className="checkout-icon"><CheckCircle2 size={29} /></span>
          <span className="checkout-eyebrow">ORDER RECEIVED</span>
          <h1>Thank you for your <em>order.</em></h1>
          <p>Your order has been sent to Mini Marvels and saved in the WooCommerce store.</p>
          <div className="checkout-order-reference">
            <span>ORDER NUMBER</span>
            <strong>#{order.order_number || order.order_id}</strong>
            <small>{String(order.status || "received").replaceAll("-", " ")}</small>
          </div>
          <p className="checkout-note">Payment method: Cash on delivery. The store team will contact you to confirm delivery details.</p>
          <div className="checkout-actions">
            <Link to="/shop" className="checkout-primary">Continue shopping <ArrowRight size={15} /></Link>
            <Link to="/" className="checkout-secondary">Back to home</Link>
          </div>
        </section>
      </main>
    );
  }

  if (isLoading && items.length === 0) {
    return <main className="checkout-page"><section className="checkout-message"><p>Loading your bag…</p></section></main>;
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <section className="checkout-message">
          <span className="checkout-icon"><ShoppingBag size={27} /></span>
          <h1>Your bag is <em>empty.</em></h1>
          <p>Add a product before continuing to checkout.</p>
          <Link to="/shop" className="checkout-primary">Explore the shop <ArrowRight size={15} /></Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page checkout-page-live">
      <header className="checkout-live-header">
        <span className="checkout-eyebrow">SECURE CHECKOUT</span>
        <h1>Complete your <em>order.</em></h1>
        <p>Your order and stock are checked by WooCommerce before it is placed.</p>
      </header>

      {error && <p className="checkout-error" role="alert">{error}</p>}

      <div className="checkout-live-layout">
        <section className="checkout-form-card">
          <div className="checkout-step-heading">
            <span className="checkout-step-number">01</span>
            <div><h2>Delivery details</h2><p>Where should we send your order?</p></div>
          </div>

          {step === "details" ? (
            <form className="checkout-form" onSubmit={handleAddressSubmit}>
              <div className="checkout-fields-two">
                <label>First name<input name="first_name" value={address.first_name} onChange={updateField} autoComplete="given-name" required /></label>
                <label>Last name<input name="last_name" value={address.last_name} onChange={updateField} autoComplete="family-name" required /></label>
              </div>
              <div className="checkout-fields-two">
                <label>Email address<input type="email" name="email" value={address.email} onChange={updateField} autoComplete="email" required /></label>
                <label>Phone number<input type="tel" name="phone" value={address.phone} onChange={updateField} autoComplete="tel" placeholder="+92 3XX XXXXXXX" required /></label>
              </div>
              <label>Street address<input name="address_1" value={address.address_1} onChange={updateField} autoComplete="address-line1" required placeholder="House / street / area" /></label>
              <label>Apartment, suite, etc. <span>(optional)</span><input name="address_2" value={address.address_2} onChange={updateField} autoComplete="address-line2" /></label>
              <div className="checkout-fields-two">
                <label>City<input name="city" value={address.city} onChange={updateField} autoComplete="address-level2" required /></label>
                <label>Province / region<input name="state" value={address.state} onChange={updateField} autoComplete="address-level1" placeholder="Punjab, Sindh, etc." /></label>
              </div>
              <label>Postal code <span>(optional)</span><input name="postcode" value={address.postcode} onChange={updateField} autoComplete="postal-code" /></label>
              <div className="checkout-country"><MapPin size={16} /><span>Delivering within Pakistan</span></div>
              <button className="checkout-primary checkout-submit" type="submit" disabled={isWorking}>
                {isWorking ? "Calculating delivery…" : "Continue to delivery"} <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <div className="checkout-confirmed-address">
              <p><strong>{address.first_name} {address.last_name}</strong><br />{address.address_1}{address.address_2 ? `, ${address.address_2}` : ""}<br />{address.city}{address.state ? `, ${address.state}` : ""}, Pakistan<br />{address.phone} · {address.email}</p>
              <button type="button" className="checkout-edit-button" onClick={() => setStep("details")}>Edit details</button>
            </div>
          )}

          {step === "delivery" && (
            <>
              <div className="checkout-step-heading checkout-delivery-heading">
                <span className="checkout-step-number">02</span>
                <div><h2>Delivery option</h2><p>Available options for your address.</p></div>
              </div>
              {needsShipping && shippingGroups.length > 0 ? (
                <div className="checkout-shipping-options">
                  {shippingOptions.map((rate) => (
                    <label className="checkout-shipping-option" key={`${rate.packageId}-${rate.rate_id}`}>
                      <input
                        type="radio"
                        name={`shipping-${rate.packageId}`}
                        checked={selectedRates[rate.packageId] === rate.rate_id}
                        onChange={() => setSelectedRates((current) => ({ ...current, [rate.packageId]: rate.rate_id }))}
                      />
                      <span><strong>Standard Delivery</strong><small>{rate.description || "Standard delivery to your address"}</small></span>
                      <b>{formatPrice(rate.price, rate.currency_minor_unit)}</b>
                    </label>
                  ))}
                </div>
              ) : needsShipping ? (
                <p className="checkout-error">No delivery method is available for this address. Please contact the store before placing an order.</p>
              ) : (
                <p className="checkout-country">No shipping is required for these items.</p>
              )}
              <label className="checkout-order-note">Order note <span>(optional)</span><textarea rows="3" value={customerNote} onChange={(event) => setCustomerNote(event.target.value)} placeholder="Anything we should know about delivery?" /></label>
              <div className="checkout-payment-info"><PackageCheck size={18} /><div><strong>Cash on delivery</strong><span>Pay when your order arrives.</span></div></div>
              {!codAvailable && <p className="checkout-error">Cash on delivery is not currently enabled by the store.</p>}
              <button
                type="button"
                className="checkout-primary checkout-submit"
                onClick={handlePlaceOrder}
                disabled={isWorking || !codAvailable || (needsShipping && shippingOptions.length === 0)}
              >
                {isWorking ? "Placing your order…" : "Place order"} <ArrowRight size={16} />
              </button>
              <button type="button" className="checkout-edit-button" onClick={() => setStep("details")}>Back to delivery details</button>
            </>
          )}
        </section>

        <aside className="checkout-summary-card">
          <span className="checkout-eyebrow">YOUR ORDER</span>
          <h2>Order summary</h2>
          <div className="checkout-summary-items">
            {items.map((item) => (
              <div className="checkout-summary-item" key={item.id}>
                <img src={item.image} alt="" />
                <div><strong>{item.name}</strong><span>Qty: {item.quantity}</span></div>
                <b>Rs. {new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 }).format(item.lineTotal || 0)}</b>
              </div>
            ))}
          </div>
          {cart?.totals ? (
            <>
              <div className="checkout-summary-line"><span>Items</span><b>{formatPrice(cart.totals.total_items, currencyMinorUnit)}</b></div>
              <div className="checkout-summary-line"><span>Delivery</span><b>{formatPrice(cart.totals.total_shipping, currencyMinorUnit)}</b></div>
              <div className="checkout-summary-total"><span>Total</span><strong>{formatPrice(totalPrice, currencyMinorUnit)}</strong></div>
            </>
          ) : (
            <p className="checkout-summary-note">Delivery and final total are calculated after you enter your address.</p>
          )}
          <div className="checkout-trust-note"><LockKeyhole size={15} /> Your order is processed securely by WooCommerce.</div>
        </aside>
      </div>
      <Link to="/cart" className="checkout-back-link"><ArrowLeft size={15} /> Return to bag</Link>
    </main>
  );
}

export default Checkout;
