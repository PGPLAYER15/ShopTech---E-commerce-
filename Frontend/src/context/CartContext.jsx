/**
 * Cart Context
 * 
 * Contexto de React que provee el estado del carrito a toda la aplicación.
 * Combina useReducer para manejo de estado complejo con localStorage
 * para persistencia de datos.
 * 
 * Provee:
 * - items: Array de productos en el carrito
 * - total: Total calculado del carrito
 * - itemCount: Cantidad total de items
 * - dispatch: Función para despachar acciones
 */
import { createContext, useContext, useReducer, useMemo, useEffect } from 'react';
import { cartReducer, initialCartState, calculateTotal } from '../reducers/cartReducer';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Creamos el contexto (sin valor por defecto)
const CartContext = createContext();

/**
 * CartProvider Component
 * 
 * Componente proveedor que envuelve la aplicación y proporciona
 * acceso al estado del carrito a todos los componentes hijos.
 */
export function CartProvider({ children }) {
    // Obtenemos el carrito guardado en localStorage (si existe)
    const [savedCart, setSavedCart] = useLocalStorage('cart', initialCartState);
    
    // useReducer para manejar las acciones del carrito
    const [state, dispatch] = useReducer(cartReducer, savedCart);

    // Calculamos el total con useMemo para optimización
    // Solo se recalcula cuando cambian los items
    const total = useMemo(() => calculateTotal(state.items), [state.items]);

    // Persistimos el estado en localStorage cada vez que cambia
    useEffect(() => {
        setSavedCart(state);
    }, [state, setSavedCart]);

    // Valor que será accesible en toda la aplicación
    const value = {
        items: state.items,      // Productos en el carrito
        total,                    // Total calculado
        itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0),  // Cantidad total
        dispatch                  // Función para despachar acciones
    };

    // Proveemos el valor a todos los componentes hijos
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/**
 * useCart Hook
 * 
 * Hook personalizado para acceder al contexto del carrito.
 * Lanza error si se usa fuera de un CartProvider.
 * 
 * @returns {Object} - { items, total, itemCount, dispatch }
 */
export function useCart() {
    const context = useContext(CartContext);
    
    // Validación: aseguramos que se use dentro de CartProvider
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    
    return context;
}