import React, { useContext, useState } from "react";
import './Navbar.css';
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import { ThemeContext } from "../../Context/ThemeContext"; // 👈 اضافه شده
import { FaSun, FaMoon } from "react-icons/fa"; // 👈 آیکن‌های جذاب

const Navbar = () => {
    const [menu, setMenu] = useState("shop");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { getTotalCartItems } = useContext(ShopContext);
    const { darkMode, toggleTheme } = useContext(ThemeContext); // 👈 تم

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <div className={`navbar ${darkMode ? "navbar-dark" : ""}`}>
            <div className="nav-logo" data-aos="fade-right">
                <img title="logo" src={logo} alt="logo" />
                <p>SHOPPER</p>
                <div className="hamburger" onClick={toggleMenu}>
                    ☰
                </div>
            </div>

            <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} >
                {["shop", "men", "women", "kids"].map((item) => (
                    <li
                        key={item}
                        className={menu === item ? "active" : ""}
                        onClick={() => {
                            setMenu(item);
                            setIsMenuOpen(false);
                        }}
                    >
                        <Link style={{ textDecoration: 'none' }} to={`/${item === "shop" ? "" : item}`}>
                            {item.toUpperCase()}
                        </Link>
                        {menu === item ? <hr /> : null}
                    </li>
                ))}
            </ul>

            <div className="nav-login-cart" data-aos="fade-left">
                <button className="theme-toggle-btn" onClick={toggleTheme}>
                    {darkMode ? <FaSun /> : <FaMoon />}
                </button>

                <Link to='/login'><button className="login-btn">Login</button></Link>
                <div className="cart-container">
                    <Link to='/cart'><img src={cart_icon} title="cart-icon" alt="carticon" /></Link>
                    <div className="nav-cart-count">{getTotalCartItems()}</div>
                </div>
            </div>
        </div>

    );
};

export default Navbar;
