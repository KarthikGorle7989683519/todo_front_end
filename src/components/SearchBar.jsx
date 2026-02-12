import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch }) => {
    const [keyword, setKeyword] = useState('');

    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            onSearch(keyword);
        }, 500);

        return () => clearTimeout(debounceTimer);
    }, [keyword, onSearch]);

    const handleClear = () => {
        setKeyword('');
        onSearch('');
    };

    return (
        <div className="search-bar">
            <div className="search-container">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Search todos..."
                    className="search-input"
                />
                {keyword && (
                    <button onClick={handleClear} className="clear-search" title="Clear search">
                        ×
                    </button>
                )}
            </div>
        </div>
    );
};

SearchBar.defaultProps = {
    onSearch: () => {}
};

export default SearchBar;