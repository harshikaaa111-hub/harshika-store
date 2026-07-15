import "./Hero.css";
import heroImage from "../assets/hero.jpeg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="hero-tag">
          ✨ NEW ARRIVALS 2026
        </p>

        <h1>
          Discover Your
          <br />
          Signature Style
        </h1>

        <p className="hero-text">
          Elegant collections designed for women who
          love timeless fashion with a modern touch.
        </p>

        <div className="hero-buttons">
          <button className="shop-btn">
            Shop Now
          </button>

          <button className="collection-btn">
            Explore Collection
          </button>
        </div>

      </div>

      <div className="hero-right">
        <img src={heroImage} alt="Fashion Model" />
      </div>

    </section>
  );
}

export default Hero;