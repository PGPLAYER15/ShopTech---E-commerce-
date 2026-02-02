/**
 * Products Page
 * 
 * Página principal de productos que combina:
 * - Filtros por categoría
 * - Búsqueda con debounce
 * - Sincronización con URL (useSearchParams)
 * 
 * La URL refleja los filtros aplicados, permitiendo compartir búsquedas
 * y usar el botón "atrás" del navegador.
 * 
 * Ejemplo de URL: /products?search=laptop&category=electronics
 */
import React, { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { useDebounce } from '../hooks/useDebounce';
import ProductList from '../components/products/ProductList';
import ProductFilters from '../components/products/ProductFilters';
import './Products.css';

const Products = () => {
    // ===== useSearchParams: Manejo de query strings en la URL =====
    const [searchParams, setSearchParams] = useSearchParams();
    
    // Obtenemos valores iniciales de la URL (si existen)
    const initialSearch = searchParams.get('search') || '';
    const initialCategory = searchParams.get('category') || 'all';
    
    // ===== Estados locales =====
    // searchQuery: Se actualiza inmediatamente (el input responde al instante)
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    // selectedCategory: Categoría actualmente seleccionada
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    
    // ===== Debounce: Espera 300ms después de que el usuario deje de escribir =====
    // Esto evita filtrar en cada tecla y mejora el rendimiento
    const debouncedSearch = useDebounce(searchQuery, 300);

    /**
     * Actualiza los parámetros de la URL
     * useCallback memoriza la función para optimización
     */
    const updateSearchParams = useCallback((search, category) => {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (category && category !== 'all') params.set('category', category);
        setSearchParams(params);
    }, [setSearchParams]);

    /**
     * Manejador de cambio en el input de búsqueda
     */
    const handleSearchChange = useCallback((value) => {
        setSearchQuery(value);
    }, []);

    /**
     * Manejador de cambio de categoría
     */
    const handleCategoryChange = useCallback((category) => {
        setSelectedCategory(category);
        updateSearchParams(debouncedSearch, category);
    }, [debouncedSearch, updateSearchParams]);

    // Efecto para actualizar URL cuando cambia el debounced search
    React.useEffect(() => {
        updateSearchParams(debouncedSearch, selectedCategory);
    }, [debouncedSearch, selectedCategory, updateSearchParams]);

    // ===== useMemo: Filtra productos (solo se recalcula cuando cambian las dependencias) =====
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            // Verificar si coincide con la categoría seleccionada
            const matchesCategory = selectedCategory === 'all' || 
                                   product.category === selectedCategory;
            
            // Verificar si el nombre contiene el texto de búsqueda (case insensitive)
            const matchesSearch = product.name
                .toLowerCase()
                .includes(debouncedSearch.toLowerCase());
            
            // Debe cumplir AMBAS condiciones
            return matchesCategory && matchesSearch;
        });
    }, [debouncedSearch, selectedCategory]);

    return (
        <div className="products-page">
            {/* ===== Encabezado de la página ===== */}
            <header className="products-header">
                <h1>Nuestros Productos</h1>
                <p>Encuentra lo que necesitas</p>
            </header>

            {/* ===== Componente de filtros ===== */}
            <ProductFilters
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
            />

            {/* ===== Información de resultados ===== */}
            <div className="results-info">
                <span>{filteredProducts.length} productos encontrados</span>
            </div>

            {/* ===== Lista de productos o mensaje vacío ===== */}
            {filteredProducts.length > 0 ? (
                <ProductList products={filteredProducts} />
            ) : (
                <div className="no-results">
                    <span className="no-results-icon">🔍</span>
                    <p>No se encontraron productos</p>
                    <button onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                    }}>
                        Limpiar filtros
                    </button>
                </div>
            )}
        </div>
    );
};

export default Products;
