/**
 * ProductDetail Page
 * 
 * Página de detalle de un producto individual.
 * Muestra información completa del producto y permite agregarlo al carrito.
 * 
 * Usa useParams de react-router-dom para obtener el ID del producto
 * desde la URL (ej: /products/5)
 */
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { CART_ACTIONS } from '../reducers/cartReducer';
import './ProductDetail.css';

const ProductDetail = () => {
    // ===== Hooks de React Router =====
    const { id } = useParams();       // Obtiene el ID de la URL
    const navigate = useNavigate();   // Para navegación programática
    
    // Hook del carrito
    const { dispatch } = useCart();

    // Buscamos el producto por ID (convertimos a número para comparar)
    const product = products.find(p => p.id === parseInt(id));

    // ===== Estado: Producto No Encontrado =====
    if (!product) {
        return (
            <div className="product-detail-page">
                <div className="product-not-found">
                    <span className="not-found-icon">🔍</span>
                    <h2>Producto no encontrado</h2>
                    <p>El producto que buscas no existe</p>
                    <Link to="/products" className="back-btn">
                        Ver todos los productos
                    </Link>
                </div>
            </div>
        );
    }

    /**
     * Agrega el producto al carrito
     */
    const handleAddToCart = () => {
        dispatch({
            type: CART_ACTIONS.ADD_TO_CART,
            payload: product
        });
    };

    // ===== Estado: Producto Encontrado =====
    return (
        <div className="product-detail-page">
            {/* Botón para volver a la página anterior */}
            <button className="back-link" onClick={() => navigate(-1)}>
                ← Volver
            </button>

            <div className="product-detail">
                {/* ===== Imagen del Producto ===== */}
                <div className="product-detail-image">
                    <span>{product.image}</span>
                </div>

                {/* ===== Información del Producto ===== */}
                <div className="product-detail-info">
                    {/* Categoría como badge */}
                    <span className="product-category">{product.category}</span>
                    
                    {/* Nombre del producto */}
                    <h1 className="product-name">{product.name}</h1>
                    
                    {/* Rating con estrellas */}
                    <div className="product-rating">
                        <span className="stars">
                            {'⭐'.repeat(Math.floor(product.rating))}
                        </span>
                        <span className="rating-value">{product.rating}</span>
                    </div>

                    {/* Descripción */}
                    <p className="product-description">{product.description}</p>

                    {/* Precio y disponibilidad */}
                    <div className="product-price-section">
                        <span className="product-price">${product.price.toFixed(2)}</span>
                        <span className="product-stock">
                            {product.stock > 0 
                                ? `✓ ${product.stock} en stock` 
                                : '✗ Agotado'}
                        </span>
                    </div>

                    {/* ===== Botones de Acción ===== */}
                    <div className="product-actions">
                        <button 
                            className="btn-add-to-cart"
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}  // Deshabilitado si no hay stock
                        >
                            🛒 Agregar al Carrito
                        </button>
                        <Link to="/cart" className="btn-view-cart">
                            Ver Carrito
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
