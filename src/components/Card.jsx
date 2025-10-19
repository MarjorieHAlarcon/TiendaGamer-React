import React, { useContext } from 'react';
import './Card.css';
import CartContext from '../contexts/CartContext'; // 🧩 Importamos el contexto del carrito

function Card({ producto }) {
  const { addItem } = useContext(CartContext); // 🔗 Accedemos a la función para agregar productos

  const handleAddToCart = () => {
    // Adaptamos las propiedades del producto al formato esperado por el carrito
    const item = {
      id: producto.id,
      title: producto.nombre,
      price: producto.precio,
      img: producto.imagen,
      descripcion: producto.descripcion
    };
    addItem(item);
  };

  return (
    <article className="product-card">
      <header className="product-header">
        <h3 className="product-name">{producto.nombre}</h3>
      </header>

      <img
        className="product-image"
        src={producto.imagen}
        alt={producto.nombre}
      />

      <section className="product-info">
        <p className="product-desc">{producto.descripcion}</p>

        <ul className="product-specs">
          {producto.especificaciones.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <footer className="product-footer">
        <strong className="product-price">
          ${producto.precio.toLocaleString()}
        </strong>
        <button className="buy-btn" onClick={handleAddToCart}>
          Agregar al carrito
        </button>
      </footer>
    </article>
  );
}

export default Card;



