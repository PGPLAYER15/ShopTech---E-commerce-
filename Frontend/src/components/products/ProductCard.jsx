/**
 * ProductCard Component
 * 
 * Componente que muestra una tarjeta individual de producto.
 * Incluye imagen, nombre, precio, enlace a detalles y botón para agregar al carrito.
 * 
 * Props:
 * - product: Objeto con los datos del producto (id, name, price, image)
 * 
 * Optimizado con React.memo para evitar re-renders innecesarios.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CART_ACTIONS } from '../../reducers/cartReducer';

const ProductCard = ({ product }) => {
    // Obtenemos dispatch del contexto del carrito para poder despachar acciones
    const { dispatch } = useCart();

    /**
     * Manejador para agregar el producto al carrito
     * Despacha una acción ADD_TO_CART con el producto como payload
     */
    const handleAddToCart = (e) => {
        e.preventDefault();  // Evita que el Link navegue al hacer click en el botón
        dispatch({
            type: CART_ACTIONS.ADD_TO_CART,
            payload: product
        });
    };

    return (
        // Toda la tarjeta es un Link a los detalles del producto
        <Link to={`/products/${product.id}`} className='product-card'>
            {/* Imagen del producto (emoji en este caso) */}
            <span className="product-emoji">{product.image}</span>
            
            {/* Información del producto */}
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            
            {/* Botón para agregar al carrito */}
            <button onClick={handleAddToCart}>Add to Cart</button>
        </Link>
    );
};

// React.memo evita re-renders si las props no cambian
export default React.memo(ProductCard);