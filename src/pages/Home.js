import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to ShopHub</h1>
          <p className="hero-subtitle">
            Discover amazing products at unbeatable prices
          </p>
          <Link to="/products" className="hero-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>
        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all-container">
          <Link to="/products" className="view-all-button">
            View All Products
          </Link>
        </div>
      </section>

      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card">
            <span className="category-icon">💻</span>
            <h3>Electronics</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">👟</span>
            <h3>Footwear</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">🎒</span>
            <h3>Accessories</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">🏠</span>
            <h3>Home</h3>
          </div>
          <div className="category-card">
            <span className="category-icon">💪</span>
            <h3>Fitness</h3>
          </div>
        </div>
      </section>
    </div>
  );
}
