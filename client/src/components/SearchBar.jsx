import { useState } from 'react';

export default function SearchBar({ initial = '', onSearch, placeholder, big }) {
  const [value, setValue] = useState(initial);
  return (
    <form
      className={`search ${big ? 'search-big' : ''}`}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(value.trim());
      }}
    >
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder || 'Search by name, skill or city'}
        aria-label="Search freelancers"
      />
      <button type="submit" className="btn btn-saffron">Search</button>
    </form>
  );
}
