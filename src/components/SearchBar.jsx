import { useState } from 'react';

export default function SearchBar({ onSearch, placeholder = 'Search medicines...' }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="input-field flex-1"
        />
        <button type="submit" className="btn-primary">
          Search
        </button>
      </div>
    </form>
  );
}
