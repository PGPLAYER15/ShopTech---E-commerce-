/**
 * CartItem Component
 * 
 * Componente que muestra un item individual dentro del carrito.
 * Permite modificar cantidad (+/-) y eliminar el producto.
 * 
 * Props:
 * - item: Objeto con datos del producto (id, name, price, quantity, image)
 * 
 * Optimizado con React.memo para evitar re-renders innecesarios.
 */
import React from 'react';
import { useCart } from '../../context/CartContext';
import { CART_ACTIONS } from '../../reducers/cartReducer';
import './CartItem.css';

const CartItem = ({ item }) => {
    // Obtenemos dispatch del contexto para poder modificar el carrito
    const { dispatch } = useCart();

    /**
     * Incrementa la cantidad del producto en 1
     */
    const handleIncrement = () => {
        dispatch({
            type: CART_ACTIONS.UPDATE_QUANTITY,
            payload: { id: item.id, quantity: item.quantity + 1 }
        });
    };

    /**
     * Decrementa la cantidad del producto en 1
     * Solo si la cantidad actual es mayor a 1
     */
    const handleDecrement = () => {
        if (item.quantity > 1) {
            dispatch({
                type: CART_ACTIONS.UPDATE_QUANTITY,
                payload: { id: item.id, quantity: item.quantity - 1 }
            });
        }
    };

    /**
     * Elimina completamente el producto del carrito
     */
    const handleRemove = () => {
        dispatch({
            type: CART_ACTIONS.REMOVE_FROM_CART,
            payload: item.id  // Solo necesitamos el ID para identificar qué eliminar
        });
    };

    return (
        <div className="cart-item">
            {/* Imagen/Emoji del producto */}
            <div className="cart-item-image">
                <span>{item.image}</span>
            </div>

            {/* Información del producto */}
            <div className="cart-item-info">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
            </div>

            {/* Controles de cantidad (+/-) */}
            <div className="cart-item-quantity">
                <button 
                    className="quantity-btn"
                    onClick={handleDecrement}
                    disabled={item.quantity <= 1}  // Deshabilitado si cantidad es 1
                >
                    −
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button 
                    className="quantity-btn"
                    onClick={handleIncrement}
                >
                    +
                </button>
            </div>

            {/* Subtotal (precio × cantidad) */}
            <div className="cart-item-subtotal">
                <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>

            {/* Botón para eliminar del carrito */}
            <button className="cart-item-remove" onClick={handleRemove}>
                🗑️
            </button>
        </div>
    );
};

// React.memo evita re-renders si las props no cambian
export default React.memo(CartItem);
