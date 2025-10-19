import React from 'react';
import Card from '../components/Card';
import { productos } from '../data/Products';
import './Products.css';

export default function Products() {
  return (
    <main className="products-page">
      <h1>Catálogo Gamer 🎮</h1>
      <section className="products-grid">
        {productos.map((producto) => (
          <Card key={producto.id} producto={producto} />
        ))}
      </section>
    </main>
  );
}




