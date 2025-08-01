import './Search.css';

function Search({ onSearchChange }) {
  return (
    <div className="search-wrapper">
      <input
        id="search-wrapperclass"
        type="text"
        placeholder="Search Pokemon..."
        onChange={(e) => onSearchChange(e.target.value.toLowerCase())}
      />
    </div>
  );
}

export default Search;
