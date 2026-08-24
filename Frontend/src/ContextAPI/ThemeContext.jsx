import { createContext } from "react";
import ThemeLocalStorage from "../Common/ThemeLocalStorage";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [storedValue, setStoredValue] = ThemeLocalStorage("theme", "")

    return (
        <ThemeContext.Provider value={{ storedValue, setStoredValue }}>
            {children}
        </ThemeContext.Provider>
    )
};

export { ThemeContext }
