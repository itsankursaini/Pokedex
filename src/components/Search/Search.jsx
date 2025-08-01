import { useState } from 'react';

function Search({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value.toLowerCase()); // pass lowercase for case-insensitive match
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search Pokemon by name..."
        value={searchTerm}
        onChange={handleChange}
        className="search-input"
      />
    </div>
  );
}

export default Search;
