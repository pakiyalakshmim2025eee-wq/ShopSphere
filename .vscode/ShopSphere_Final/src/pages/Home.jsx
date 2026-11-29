
import React from 'react';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Headphones } from 'lucide-react';
import './Home.css';

const Home = () => {

  const categories = [
    { name: 'Electronics', emoji: '💻' },
    { name: 'Fashion', emoji: '👗' },
    { name: 'Footwear', emoji: '👟' },
    { name: 'Beauty', emoji: '💄' },
    { name: 'Home & Living', emoji: '🏠' },
    { name: 'Accessories', emoji: '⌚' }
  ];

  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 1999,
      oldPrice: 2999,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 2499,
      oldPrice: 3499,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    },
    {
      id: 3,
      name: 'Casual Sneakers',
      price: 1799,
      oldPrice: 2499,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    },
    {
      id: 4,
      name: 'Stylish Backpack',
      price: 1299,
      oldPrice: 1999,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'
    }
  ];

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">WELCOME TO SHOPSPHERE</span>

          <h1>
            Discover Your
            <span> Perfect Style</span>
          </h1>

          <p>
            Explore amazing products at unbeatable prices.
            Shop your favourites and enjoy a wonderful shopping experience.
          </p>

          <button className="shop-btn">
            Shop Now <ArrowRight size={19} />
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Shopping collection"
          />
        </div>

      </section>

      {/* Benefits */}
      <section className="benefits">

        <div className="benefit-item">
          <Truck size={30} />
          <div>
            <h3>Free Delivery</h3>
            <p>On selected orders</p>
          </div>
        </div>

        <div className="benefit-item">
          <ShieldCheck size={30} />
          <div>
            <h3>Secure Payment</h3>
            <p>Safe shopping experience</p>
          </div>
        </div>

        <div className="benefit-item">
          <ShoppingBag size={30} />
          <div>
            <h3>Quality Products</h3>
            <p>Best quality guaranteed</p>
          </div>
        </div>

        <div className="benefit-item">
          <Headphones size={30} />
          <div>
            <h3>24/7 Support</h3>
            <p>We are here to help</p>
          </div>
        </div>

      </section>

      {/* Categories */}
      <section className="categories-section">

        <div className="section-heading">
          <div>
            <p>EXPLORE COLLECTIONS</p>
            <h2>Shop By Category</h2>
          </div>
        </div>

        <div className="category-grid">

          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <span>{category.emoji}</span>
              <h3>{category.name}</h3>
            </div>
          ))}

        </div>

      </section>

      {/* Featured Products */}
      <section className="products-section">

        <div className="section-heading">
          <div>
            <p>OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>
          <button className="view-btn">
            View All <ArrowRight size={17} />
          </button>
        </div>

        <div className="product-grid">

          {products.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="discount">SALE</span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <div className="product-price">
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>

                <button className="add-cart-btn">
                  Add to Cart
                </button>
              </div>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
};

export default Home;
