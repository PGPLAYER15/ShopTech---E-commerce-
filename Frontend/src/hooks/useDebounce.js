/**
 * useDebounce Hook
 * 
 * Hook personalizado que retrasa la actualización de un valor hasta que
 * el usuario deje de cambiarlo por un tiempo determinado (delay).
 * 
 * Útil para optimizar búsquedas en tiempo real y evitar llamadas
 * excesivas a APIs o cálculos costosos.
 * 
 * @param {any} value - El valor a debouncear
 * @param {number} delay - Tiempo de espera en milisegundos
 * @returns {any} - El valor debounceado
 * 
 * Ejemplo de flujo:
 * Usuario escribe: "l" -> "la" -> "lap" -> "lapt" -> "laptop"
 * Solo se actualiza el valor después de {delay}ms sin cambios
 */
import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
    // Estado para almacenar el valor debounceado
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Creamos un timer que actualizará el valor después del delay
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup: si el valor cambia antes de que termine el timer,
        // cancelamos el timer anterior y empezamos uno nuevo
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]); // Se ejecuta cuando cambia value o delay

    return debouncedValue;
}