import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Categories.css';

function Categories() {
  const { state } = useApp();
  const { categories } = state;

  return (
    <section className="categories">
      <h2>Shop by Category</h2>
      <div className="buttons">
        {categories.map((cat) => (
          <Link key={cat.id} to={`/category/${cat.id}`}>
            <button>{cat.label}</button>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default React.memo(Categories);
