import { Link } from "react-router-dom";
import { Palette, Sparkles, Heart } from "lucide-react";
import useMmScrollParallax from "../../hooks/useMmScrollParallax";
import StationeryDecor from "../../components/StationeryDecor/StationeryDecor";
import "./About.css";

function About() {
  const canvasRef = useMmScrollParallax();

  return (
    <main className="about mm-live-canvas" ref={canvasRef}>
      <div className="mm-content-layer">
      <section className="about-hero" data-reveal="left">
        <div className="about-hero-copy">
          <span>ABOUT MINI MARVELS</span>
          <h1>
            Little things.
            <br />
            Big imaginations.
          </h1>
          <p>Creative stationery and everyday essentials for curious little minds.</p>
        </div>
        <StationeryDecor variant="about" />
        <span className="about-hero-stamp" aria-hidden="true">
          <span>MAKE</span>
          <span>ROOM</span>
          <span>TO CREATE</span>
        </span>
      </section>

      <section className="about-story" data-reveal>
        <div className="about-story-content">
          <span>OUR STORY</span>
          <h2>Made for curious little minds.</h2>
          <p>
            We believe childhood is full of little moments that become big
            memories. From colorful pencils and creative notebooks to useful
            school and desk essentials, Mini Marvels brings together products
            that encourage children to create, explore and imagine.
          </p>
          <p>
            Our goal is simple — make everyday creativity a little more joyful.
          </p>
        </div>
      </section>

      <section className="about-values" data-reveal>
        <span>WHAT WE BELIEVE</span>
        <h2>Imagine. Create. Discover.</h2>

        <div className="about-value-grid">
          <div className="about-value">
            <div className="about-value-icon">
              <Palette size={24} strokeWidth={1.8} />
            </div>
            <h3>Creativity</h3>
            <p>
              Supplies that encourage kids to draw, color, create and express themselves.
            </p>
          </div>

          <div className="about-value">
            <div className="about-value-icon">
              <Sparkles size={24} strokeWidth={1.8} />
            </div>
            <h3>Curiosity</h3>
            <p>
              Everyday essentials that make learning and discovering feel exciting.
            </p>
          </div>

          <div className="about-value">
            <div className="about-value-icon">
              <Heart size={24} strokeWidth={1.8} />
            </div>
            <h3>Simple Joy</h3>
            <p>
              Thoughtful stationery that makes ordinary moments feel a little more special.
            </p>
          </div>
        </div>
      </section>

      <section className="about-cta" data-reveal>
        <h2>Ready to explore?</h2>
        <p>Discover creative stationery and little everyday essentials.</p>
        <Link to="/shop">EXPLORE OUR COLLECTION</Link>
      </section>
      </div>
    </main>
  );
}

export default About;
