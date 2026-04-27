interface SearchBarProps {
  query: string
  setQuery: (value: string) => void
  onSearch: () => void
  suggestions: string[]
  onSuggestionClick: (title: string) => void
}

function SearchBar({
  query,
  setQuery,
  onSearch,
  suggestions,
  onSuggestionClick,
}: SearchBarProps) {
  return (
    <div className="search-wrapper">
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter a movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button onClick={onSearch} className="search-button">
          Recommend
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-box">
          {suggestions.map((item, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => onSuggestionClick(item)}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar