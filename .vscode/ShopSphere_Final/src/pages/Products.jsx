
import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Star,
  SlidersHorizontal
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import './Products.css';

const Products = () => {

  const { addToCart } = useCart();

  const productList = [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 1999,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 2,
      name: 'Smart Watch',
      category: 'Electronics',
      price: 2499,
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    },
    {
      id: 3,
      name: 'Running Shoes',
      category: 'Footwear',
      price: 1799,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    },
    {
      id: 4,
      name: 'Backpack',
      category: 'Fashion',
      price: 1299,
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'
    },
    {
      id: 5,
      name: 'Camera',
      category: 'Electronics',
      price: 25999,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500'
    },
    {
      id: 6,
      name: 'Sunglasses',
      category: 'Accessories',
      price: 899,
      rating: 4.1,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500'
    },
    {
      id: 7,
      name: 'Handbag',
      category: 'Fashion',
      price: 1599,
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500'
    },
    {
      id: 8,
      name: 'Perfume',
      category: 'Beauty',
      price: 1199,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500'
    }
  ];

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = [
    'All',
    'Electronics',
    'Fashion',
    'Footwear',
    'Accessories',
    'Beauty'
  ];

  const filteredProducts = productList.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Our Products</h1>
          <p>Discover amazing products at the best prices.</p>
        </div>
      </div>

      <div className="products-toolbar">

        <div className="products-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-title">
          <SlidersHorizontal size={20} />
          <span>Filter Products</span>
        </div>

      </div>

      <div className="products-layout">

        <aside className="category-sidebar">
          <h3>Categories</h3>

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'active-category' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </aside>

        <section className="products-content">

          <div className="products-title">
            <h2>{category} Products</h2>
            <p>{filteredProducts.length} products found</p>
          </div>

          <div className="products-grid">

            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (

                <div className="product-box" key={product.id}>

                  <div className="product-box-image">
                    <img src={product.image} alt={product.name} />
                    <span>NEW</span>
                  </div>

                  <div className="product-box-info">

                    <p className="product-category">
                      {product.category}
                    </p>

                    <h3>{product.name}</h3>

                    <div className="rating">
                      <Star size={16} fill="#fca311" color="#fca311" />
                      <span>{product.rating}</span>
                    </div>

                    <div className="product-box-bottom">
                      <strong>₹{product.price}</strong>

                      <button
                        aria-label="Add to cart"
                        onClick={() => {
                          addToCart(product);
                          alert(`${product.name} added to cart!`);
                        }}
                      >
                        <ShoppingCart size={19} />
                      </button>
                    </div>

                  </div>

                </div>

              ))
            ) : (
              <div className="no-products">
                <h3>No products found!</h3>
                <p>Try searching for another product.</p>
              </div>
            )}

          </div>

        </section>

      </div>

    </div>
  );
};

export default Products;
