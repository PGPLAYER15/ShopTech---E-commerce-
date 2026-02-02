/**
 * Cart Page
 * 
 * Página del carrito de compras que muestra:
 * - Lista de productos agregados al carrito
 * - Resumen con subtotal, envío y total
 * - Opciones para vaciar carrito y proceder al pago
 * - Estado vacío con enlace a productos
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CART_ACTIONS } from '../reducers/cartReducer';
import CartItem from '../components/cart/CartItem';
import './Cart.css';

const Cart = () => {
    // Obtenemos estado y dispatch del contexto del carrito
    const { items, total, itemCount, dispatch } = useCart();

    /**
     * Vacía completamente el carrito
     */
    const handleClearCart = () => {
        dispatch({ type: CART_ACTIONS.CLEAR_CART });
    };

    // ===== Estado: Carrito Vacío =====
    if (items.length === 0) {
        return (
            <div className="cart-page">
                <div className="cart-empty">
                    <span className="cart-empty-icon">🛒</span>
                    <h2>Tu carrito está vacío</h2>
                    <p>¡Agrega algunos productos para comenzar!</p>
                    {/* Link para ir a ver productos */}
                    <Link to="/products" className="cart-empty-btn">
                        Ver Productos
                    </Link>
                </div>
            </div>
        );
    }

    // ===== Estado: Carrito con Productos =====
    return (
        <div className="cart-page">
            {/* Header con título y contador de productos */}
            <header className="cart-header">
                <h1>Tu Carrito</h1>
                <span className="cart-count">
                    {itemCount} {itemCount === 1 ? 'producto' : 'productos'}
                </span>
            </header>

            {/* ===== Lista de Items ===== */}
            <div className="cart-items">
                {items.map(item => (
                    <CartItem key={item.id} item={item} />
                ))}
            </div>

            {/* ===== Resumen del Carrito ===== */}
            <div className="cart-summary">
                <div className="cart-summary-row">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                    <span>Envío</span>
                    <span className="free-shipping">Gratis</span>
                </div>
                {/* Total final */}
                <div className="cart-summary-row cart-total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>

                {/* Botones de acción */}
                <div className="cart-actions">
                    <button className="btn-checkout">
                        Proceder al Pago
                    </button>
                    <button className="btn-clear" onClick={handleClearCart}>
                        Vaciar Carrito
                    </button>
                </div>
            </div>

            {/* Link para seguir comprando */}
            <div className="cart-continue">
                <Link to="/products">← Seguir comprando</Link>
            </div>
        </div>
    );
};

export default Cart;
