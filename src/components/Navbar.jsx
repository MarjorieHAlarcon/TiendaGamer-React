import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import CartContext from '../contexts/CartContext';
import AuthContext from '../contexts/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">🎮 Tienda Gamer</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Inicio</Link></li>
        {!user && (
          <>
            <li><Link to="/login">Ingresar</Link></li>
            <li><Link to="/registro">Registrarse</Link></li>
          </>
        )}
        {user && (
          <>
            <li>Hola, {user.email}</li>
            <li><button className="btn-logout" onClick={logout}>Cerrar sesión</button></li>
          </>
        )}
        <li><Link to="/carrito">🛒 Carrito ({cart.length})</Link></li>
      </ul>
    </nav>
  );
}

//// :) 

