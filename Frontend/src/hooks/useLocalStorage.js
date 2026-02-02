/**
 * useLocalStorage Hook
 * 
 * Hook personalizado para persistir estado en localStorage.
 * Sincroniza automáticamente el estado de React con localStorage,
 * permitiendo que los datos persistan entre recargas de página.
 * 
 * @param {string} key - Clave bajo la cual se guardará el valor en localStorage
 * @param {any} initialValue - Valor inicial si no existe en localStorage
 * @returns {[any, Function]} - Tupla con [valor actual, función para actualizar]
 * 
 * Ejemplo de uso:
 * const [theme, setTheme] = useLocalStorage('theme', 'dark');
 */
import { useState } from "react";

export function useLocalStorage(key, initialValue) {
    // Inicializamos el estado con una función para que solo se ejecute una vez
    const [storedValue, setStoredValue] = useState(() => {
        try {
            // Intentamos obtener el valor de localStorage
            const item = window.localStorage.getItem(key);
            // Si existe, lo parseamos; si no, usamos el valor inicial
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            // Si hay error (ej: JSON inválido), usamos valor inicial
            console.error("Error leyendo localStorage: ", error);
            return initialValue;
        }
    });

    /**
     * Función para actualizar el valor
     * Acepta un valor directo o una función updater (como setState)
     */
    const setValue = (value) => {
        try {
            // Soportamos tanto valores directos como funciones updater
            const valueToStore = value instanceof Function 
                ? value(storedValue)  // Si es función, la ejecutamos con el valor actual
                : value;

            // Actualizamos el estado de React
            setStoredValue(valueToStore);

            // Guardamos en localStorage
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error("Error guardando en localStorage: ", error);
        }
    };

    // Retornamos tupla similar a useState
    return [storedValue, setValue];
}