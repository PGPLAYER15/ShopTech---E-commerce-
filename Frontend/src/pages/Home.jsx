/**
 * Home Page
 * 
 * Página de inicio del e-commerce que incluye:
 * - Hero Section: Banner principal con CTA
 * - Featured Products: Los primeros 3 productos destacados
 * - Features Section: Beneficios de la tienda
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import './Home.css';

const Home = () => {
    // Obtenemos los primeros 3 productos como "destacados"
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="home-page">
            {/* ===== Hero Section ===== */}
            {/* Banner principal con título, subtítulo y botón de acción */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Bienvenido a <span className="brand">ShopTech</span>
                    </h1>
                    <p className="hero-subtitle">
                        Descubre los mejores productos de tecnología con los mejores precios
                    </p>
                    {/* CTA: Call To Action - Lleva a la página de productos */}
                    <Link to="/products" className="hero-btn">
                        Ver Productos
                    </Link>
                </div>
                {/* Decoración visual con emoji animado */}
                <div className="hero-decoration">
                    <span className="hero-emoji">🛍️</span>
                </div>
            </section>

            {/* ===== Featured Products Section ===== */}
            {/* Muestra una selección de productos destacados */}
            <section className="featured-section">
                <div className="section-header">
                    <h2>Productos Destacados</h2>
                    <Link to="/products" className="see-all">
                        Ver todos →
                    </Link>
                </div>
                {/* Grid de productos destacados */}
                <div className="featured-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* ===== Features Section ===== */}
            {/* Beneficios/características de la tienda */}
            <section className="features-section">
                <div className="feature">
                    <span className="feature-icon">🚚</span>
                    <h3>Envío Gratis</h3>
                    <p>En todos los pedidos</p>
                </div>
                <div className="feature">
                    <span className="feature-icon">🔒</span>
                    <h3>Pago Seguro</h3>
                    <p>100% protegido</p>
                </div>
                <div className="feature">
                    <span className="feature-icon">💬</span>
                    <h3>Soporte 24/7</h3>
                    <p>Siempre disponibles</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
