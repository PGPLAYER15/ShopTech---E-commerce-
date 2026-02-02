/**
 * ProductList Component
 * 
 * Componente contenedor que renderiza una lista de productos en formato grid.
 * Utiliza el patrón de composición para renderizar ProductCard por cada producto.
 * 
 * Props:
 * - products: Array de objetos producto a mostrar
 * 
 * El grid es responsive y se ajusta automáticamente según el tamaño de pantalla.
 */
import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ products }) => {
    return (
        // Contenedor grid que distribuye las tarjetas de producto
        <div className="product-grid">
            {/* Iteramos sobre cada producto y renderizamos un ProductCard */}
            {products.map(product => (
                <ProductCard 
                    key={product.id}  // Key único para optimización de React
                    product={product}  // Pasamos el objeto producto completo
                />
            ))}
        </div>
    );
};

export default ProductList;
