import React from 'react';
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import './Navbar.css';

const Navbar = () => {
    const { itemCount } = useCart();

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" className="logo">🛍️ ShopTech</Link>
            </div>
            
            <ul className="navbar-links">
                <li>
                    <NavLink 
                        to="/" 
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/products"
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Products
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/cart"
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        🛒 Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;