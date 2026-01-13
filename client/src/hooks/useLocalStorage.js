import { useState, useEffect } from 'react';

/**
 * A hook that syncs state with local storage.
 * @param {string} key - The key to store in local storage.
 * @param {any} initialValue - The initial value if nothing is in local storage.
 * @returns {[any, Function]} - The state and setter function.
 */
function useLocalStorage(key, initialValue) {
    // Get initial value from local storage or use initialValue
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    // Effect to update local storage when state changes
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error(`Error writing to localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

export default useLocalStorage;
