import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const { getCartCount } = useContext(CartContext);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🌿 Makkal Marunthakam
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/products" className="navbar-link">Products</Link>
          
          {user ? (
            <>
              <Link to="/orders" className="navbar-link">My Orders</Link>
              <Link to="/profile" className="navbar-link">Profile</Link>
              {isAdmin && (
                <Link to="/admin" className="navbar-link admin-link">Admin</Link>
              )}
              <Link to="/cart" className="navbar-link cart-link">
                🛒 Cart ({getCartCount()})
              </Link>
              <button onClick={logout} className="btn btn-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/cart" className="navbar-link cart-link">
                🛒 Cart ({getCartCount()})
              </Link>
              <Link to="/login" className="btn btn-login">Login</Link>
              <Link to="/register" className="btn btn-register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
