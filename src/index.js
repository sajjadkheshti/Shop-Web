import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ShopContextProvider from './Context/ShopContext';
import ThemeProvider from './Context/ThemeContext'; // 👈 اضافه کردن context

import AOS from 'aos';                  // ✅ اضافه کن
import 'aos/dist/aos.css';              // ✅ استایل AOS

// ⬇ راه‌اندازی AOS
AOS.init({
    duration: 800,
    once: true,
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ShopContextProvider>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </ShopContextProvider>
);
