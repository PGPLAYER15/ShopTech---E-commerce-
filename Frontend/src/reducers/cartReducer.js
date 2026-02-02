/**
 * Cart Reducer
 * 
 * Reducer que maneja toda la lógica del carrito de compras.
 * Implementa el patrón Flux/Redux para manejar el estado de forma predecible.
 * 
 * Acciones disponibles:
 * - ADD_TO_CART: Agrega un producto o incrementa su cantidad
 * - REMOVE_FROM_CART: Elimina un producto del carrito
 * - UPDATE_QUANTITY: Actualiza la cantidad de un producto
 * - CLEAR_CART: Vacía todo el carrito
 */

// ===== Tipos de acciones disponibles =====
export const CART_ACTIONS = {
    ADD_TO_CART: 'ADD_TO_CART',
    REMOVE_FROM_CART: 'REMOVE_FROM_CART',
    UPDATE_QUANTITY: 'UPDATE_QUANTITY',
    CLEAR_CART: 'CLEAR_CART'
};

// ===== Estado inicial del carrito =====
export const initialCartState = {
    items: [],  // Array de productos en el carrito
    total: 0    // Total calculado (se calcula en el contexto con useMemo)
};

/**
 * Reducer principal del carrito
 * @param {Object} state - Estado actual del carrito
 * @param {Object} action - Acción a ejecutar { type, payload }
 * @returns {Object} - Nuevo estado del carrito
 */
export function cartReducer(state, action) {
    switch(action.type) {
        // ===== AGREGAR PRODUCTO AL CARRITO =====
        case CART_ACTIONS.ADD_TO_CART: {
            // Buscamos si el producto ya existe en el carrito
            const existingItem = state.items.find(item => item.id === action.payload.id);
        
            if (existingItem) {
                // SI EXISTE: Incrementamos la cantidad en 1
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }  // Incrementar cantidad
                            : item  // Mantener otros items sin cambios
                    )
                };
            }

            // NO EXISTE: Agregamos el producto con cantidad inicial de 1
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }]
            };
        }

        // ===== ELIMINAR PRODUCTO DEL CARRITO =====
        case CART_ACTIONS.REMOVE_FROM_CART: {
            // Filtramos el producto a eliminar por su ID
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            };
        }
        
        // ===== ACTUALIZAR CANTIDAD DE UN PRODUCTO =====
        case CART_ACTIONS.UPDATE_QUANTITY: {
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }  // Nueva cantidad
                        : item
                )
            };
        }
        
        // ===== LIMPIAR TODO EL CARRITO =====
        case CART_ACTIONS.CLEAR_CART: {
            return initialCartState;  // Retornamos el estado inicial vacío
        }
        
        // ===== ACCIÓN NO RECONOCIDA =====
        default:
            return state;
    }
}

/**
 * Helper para calcular el total del carrito
 * @param {Array} items - Array de items en el carrito
 * @returns {number} - Total calculado (precio * cantidad de cada item)
 */
export const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};