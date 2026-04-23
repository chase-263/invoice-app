import React, { useState } from 'react';

const FilterBar = ({ currentFilter, onFilterChange, invoiceCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  const filters = ['draft', 'pending', 'paid'];

  const handleCheckbox = (filter) => {
    if (currentFilter === filter) {
      onFilterChange('all');
    } else {
      onFilterChange(filter);
    }
  };

  return (
    <div className="filter-bar">
      <button
        className="filter-toggle"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="filter-label">
          Filter <span className="filter-label-full">by status</span>
        </span>
        <svg
          className={`filter-chevron ${isOpen ? 'open' : ''}`}
          width="11"
          height="7"
          viewBox="0 0 11 7"
          fill="none"
        >
          <path
            d="M1 1L5.5 5.5L10 1"
            stroke="#7C5DFA"
            strokeWidth="2"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="filter-dropdown" role="listbox">
          {filters.map(filter => (
            <label key={filter} className="filter-option">
              <input
                type="checkbox"
                checked={currentFilter === filter}
                onChange={() => handleCheckbox(filter)}
                aria-label={`Filter by ${filter}`}
              />
              <span className="filter-checkbox-custom" aria-hidden="true">
                {currentFilter === filter && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </span>
              <span className="filter-option-label">
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterBar;