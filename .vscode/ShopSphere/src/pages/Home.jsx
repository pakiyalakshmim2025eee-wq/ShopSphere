{/*import React from 'react'
import About from './About'

const Home = ({name}) => {
  return (
    <div>
      <About name = {name}/>
    </div>
  )
}

export default Home*/}




import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiShoppingBag } from 'react-icons/fi'
import { CartContext } from './CartContext'
import './Home.css'

const Home = () => {

  const { addToCart } = useContext(CartContext)

  const categories = [
    {
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500'
    },
    {
      name: 'Fashion',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500'
    },
    {
      name: 'Footwear',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    }
  ]

  const products = [
    {
      id: 1,
      name: 'Smart Watch',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: 'Electronics'
    },
    {
      id: 2,
      name: 'Wireless Headphones',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'Electronics'
    },
    {
      id: 3,
      name: 'Running Shoes',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      category: 'Footwear'
    },
    {
      id: 4,
      name: 'Casual Backpack',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      category: 'Accessories'
    }
  ]

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <p className="hero-tagline">WELCOME TO SHOPSPHERE</p>

          <h1>
            Discover Your
            <span> Perfect Style</span>
          </h1>

          <p>
            Explore the latest trends and find everything you need
            at amazing prices. Shopping made simple and enjoyable.
          </p>

          <a href="#products" className="shop-btn">
            Shop Now <FiArrowRight />
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Shopping collection"
          />
        </div>

      </section>

      {/* Categories Section */}
      <section className="categories-section" id="categories">

        <div className="section-heading">
          <h2>Shop by Category</h2>
          <p>Explore our wide range of categories</p>
        </div>

        <div className="category-container">

          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <img src={category.image} alt={category.name} />

              <div className="category-info">
                <h3>{category.name}</h3>
              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Products Section */}
      <section className="products-section" id="products">

        <div className="section-heading">
          <h2>Featured Products</h2>
          <p>Discover our popular products</p>
        </div>

        <div className="products-container">

          {products.map(product => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">

                <p className="product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <h4>₹{product.price.toLocaleString('en-IN')}</h4>

                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  <FiShoppingBag />
                  Add to Cart
                </button>

              </div>

            </div>
          ))}

        </div>

        <div className="view-cart">
          <Link to="/cart">
            View Shopping Cart <FiArrowRight />
          </Link>
        </div>

      </section>

      {/* About Section */}
      <section className="about-section" id="about">

        <h2>About ShopSphere</h2>

        <p>
          ShopSphere is your one-stop online shopping destination.
          We bring together quality products, great prices and
          a convenient shopping experience.
        </p>

      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">

        <h2>Contact Us</h2>

        <p>
          Have questions? We are here to help you.
        </p>

        <p>Email: support@shopsphere.com</p>

      </section>

    </div>
  )
}

export default Home
