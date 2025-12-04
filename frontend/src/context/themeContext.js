import { createContext, useState } from "react";

export const ThemeContext = createContext();

// --- NEW Professional Light Theme Palette ---
const lightTheme = {
  background: "#F9FAFB", // A very light, clean gray (Tailwind gray-50)
  text: "#1F2937",       // A dark, readable gray (Tailwind gray-800)
  card: "#FFFFFF",       // Pure white for cards
  buttonBg: "#4F46E5",   // A modern indigo (Tailwind indigo-600)
  buttonText: "#FFFFFF",
  navbarBg: "#FFFFFF",   // White navbar for a clean, floating look
  footerBg: "#111827",   // Dark footer for contrast (Tailwind gray-900)
};

// --- NEW Professional Dark Theme Palette ---
const darkTheme = {
  background: "#111827", // A very dark blue-gray (Tailwind gray-900)
  text: "#F3F4F6",       // A soft, light gray (Tailwind gray-100)
  card: "#1F2937",       // A dark gray for cards (Tailwind gray-800)
  buttonBg: "#4F46E5",   // The same indigo, which pops on dark backgrounds
  buttonText: "#FFFFFF",
  navbarBg: "#1F2937",   // Dark navbar (Tailwind gray-800)
  footerBg: "#111827",   // Darkest background (Tailwind gray-900)
};

export const ThemeProvider = ({ children }) => {
  // --- YOUR EXISTING LOGIC (UNCHANGED) ---
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};