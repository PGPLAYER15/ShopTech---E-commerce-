/**
 * ProductFilters Component
 * 
 * Componente de filtros para la búsqueda y categorización de productos.
 * Implementa el patrón de "Controlled Component" donde el estado
 * es manejado por el componente padre (Products page).
 * 
 * Props:
 * - searchQuery: String con el valor actual del input de búsqueda
 * - onSearchChange: Callback cuando cambia el texto de búsqueda
 * - selectedCategory: ID de la categoría seleccionada actualmente
 * - onCategoryChange: Callback cuando cambia la categoría
 * 
 * Optimizado con React.memo para evitar re-renders innecesarios.
 */
import React from 'react';
import { categories } from '../../data/products';
import './ProductFilters.css';

const ProductFilters = ({ 
    searchQuery, 
    onSearchChange, 
    selectedCategory, 
    onCategoryChange 
}) => {
    return (
        <div className="product-filters">
            {/* ===== Sección de Búsqueda ===== */}
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchQuery}  // Valor controlado desde el padre
                    onChange={(e) => onSearchChange(e.target.value)}  // Notifica cambios al padre
                    className="search-input"
                />
                <span className="search-icon">🔍</span>
            </div>

            {/* ===== Filtros de Categoría ===== */}
            <div className="category-filters">
                {/* Mapeamos todas las categorías disponibles */}
                {categories.map(category => (
                    <button
                        key={category.id}
                        // Clase 'active' si esta categoría está seleccionada
                        className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                        onClick={() => onCategoryChange(category.id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

// Memo previene re-renders si las props no cambian
export default React.memo(ProductFilters);
