import { createContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const ThemeContext = createContext();

export function ThemeProvider({children}){
    const[savedTheme, setSavedTheme] = useLocalStorage('light','dark' )

    const toggleTheme = () =>{
        setSavedTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
        
    }

    const value = useMemo(()=> ({
        theme:savedTheme,
        toggleTheme
    }),[savedTheme])

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}