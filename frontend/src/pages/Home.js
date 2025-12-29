import React, { useState, useEffect } from 'react';
import axiosInstance from '../config/axiosConfig';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await axiosInstance.get('/api/products?sort=createdAt');
      setFeaturedProducts(data.slice(0, 6));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>🌿 Welcome to Makkal Marunthakam Store</h1>
          <p>Your Trusted Source for Traditional and Herbal Medicines</p>
          <a href="/products" className="btn btn-primary btn-large">
            Shop Now
          </a>
        </div>
      </section>

      <section className="benefits">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🌱</div>
              <h3>100% Natural</h3>
              <p>All products made from pure natural herbs</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">✅</div>
              <h3>Quality Assured</h3>
              <p>Tested and certified by experts</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Quick and reliable shipping</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Affordable rates for quality products</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          {loading ? (
            <div className="loading">Loading products...</div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          <div className="text-center" style={{ marginTop: '30px' }}>
            <a href="/products" className="btn btn-primary">
              View All Products
            </a>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <h2>About Traditional Medicine</h2>
          <p>
            Traditional and herbal medicines have been used for thousands of years to treat various
            ailments and promote overall wellness. Our carefully curated selection of products
            brings the wisdom of ancient healing practices to your doorstep.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
