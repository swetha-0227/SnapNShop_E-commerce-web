import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Search.css';

function Search() {
  const [query, setQuery] = useState('');
  const { setSearchQuery } = useApp();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchQuery(query.trim());
      navigate('/search');
    }
  };

  return (
    <div className="searchBar">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search Product"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}

export default React.memo(Search);