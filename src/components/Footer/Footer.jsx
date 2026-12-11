import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  UserRound,
  MessageCircle,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import storeDetails from "../../data/storeDetails";
import miniMarvelsLogo from "../../assets/Logo.png";
import "./Footer.css";

const categoryLinks = [
  ["Bags", "/shop?category=Bags"],
  ["Pouches", "/shop?category=Pouches"],
  ["Lunchboxes & Bottles", "/shop?category=Lunchboxes%20%26%20Bottles"],
  ["Art & Crafts", "/shop?category=Art%20%26%20Crafts"],
  ["Stationery", "/shop?category=Writing%20Essentials"],
  ["Desk Accessories", "/shop?category=Desk%20Accessories"],
];

function Footer() {
  return (
    <footer className="footer" data-reveal="fade">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Mini Marvels home">
            <img
              className="footer-logo-image"
              src={miniMarvelsLogo}
              alt=""
              aria-hidden="true"
            />
            <span className="footer-logo-name">Mini Marvels</span>
          </Link>
          <p>
            Creative stationery and little everyday essentials made
            for big imaginations.
          </p>
          <div className="footer-socials" aria-label="Social media">
            {storeDetails.facebookUrl ? (
              <a href={storeDetails.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
            ) : (
              <span title="Facebook page link will be added later"><FaFacebookF size={16} /></span>
            )}
            {storeDetails.instagramUrl ? (
              <a href={storeDetails.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
            ) : (
              <span title="Instagram page link will be added later"><FaInstagram size={16} /></span>
            )}
          </div>
          {storeDetails.isDemo && <small className="footer-demo-note">Contact details shown here are temporary demo values.</small>}
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop all</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-column">
            <h3>Categories</h3>
            {categoryLinks.map(([label, href]) => (
              <Link to={href} key={label}>{label}</Link>
            ))}
          </div>

          <div className="footer-column">
            <h3>Your account</h3>
            <Link to="/cart"><ShoppingBag size={15} /> Shopping bag</Link>
            <Link to="/my-account"><UserRound size={15} /> My account</Link>
            <Link to="/checkout">Checkout information</Link>
          </div>

          <div className="footer-column footer-contact-column">
            <h3>Get in touch</h3>
            <div className="footer-contact-item">
              <Phone size={15} />
              <span>{storeDetails.phoneDisplay} <small>(Demo)</small></span>
            </div>
            <div className="footer-contact-item">
              <Mail size={15} />
              <span>{storeDetails.emailDisplay} <small>(Demo)</small></span>
            </div>
            <div className="footer-contact-item">
              <MessageCircle size={15} />
              <span>{storeDetails.whatsappDisplay} <small>(Demo WhatsApp)</small></span>
            </div>
            <div className="footer-contact-item">
              <MapPin size={15} />
              <span>Business location to be added</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mini Marvels. All rights reserved.</p>
        <div className="footer-bottom-links">
          <span>Privacy Policy</span>
          <span>Terms &amp; Conditions</span>
          <span>Customer accounts and orders powered by WooCommerce</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
