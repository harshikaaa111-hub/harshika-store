import "./FeaturedProducts.css";
import photo2 from "../photo2.jpeg";
import photo3 from "../photo3.jpeg";
import photo4 from "../photo4.jpeg"; 
import photo5 from "../photo5.jpeg";

function FeaturedProducts() {
  return (
    <section className="featured">

      <div className="section-header" id="new-arrivals">
        <p>NEW ARRIVALS</p>
        <h2>Best Sellers</h2>
      </div>

      <div className="products-grid">

        <div className="product-card">
          <div className="product-image">
            <img src={photo4} alt="Elegant Kurti"/>
          </div>

          <h3>Elegant Kurti</h3>

          <p>₹999</p>

          <button>View Product</button>
        </div>

        <div className="product-card">
          <div className="product-image">
            <img src={photo5} alt="Floral Dress"/>
          </div>

          <h3>Floral Dress</h3>

          <p>₹1,499</p>

          <button>View Product</button>
        </div>

        <div className="product-card">
          <div className="product-image">
            <img src={photo3} alt="Co-Ord Set"/>
          </div>

          <h3>Co-Ord Set</h3>

          <p>₹1,899</p>

          <button>View Product</button>
        </div>

        <div className="product-card">
          <div className="product-image">
            <img src={photo2} alt="party wear"/>
          </div>

          <h3>Party Wear</h3>

          <p>₹2,299</p>

          <button>View Product</button>
        </div>

      </div>

    </section>
  );
}

export default FeaturedProducts;