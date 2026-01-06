import React from 'react';

const FilterForm = ({ filterText, onFilterChange }) => {
    const handleChange = (e) => {
        onFilterChange(e.target.value);
    };

    return (
        <div style={{ marginBottom: '20px' }}>
            <label htmlFor="filter" style={{ marginRight: '10px' }}>Filter by Title:</label>
            <input
                type="text"
                id="filter"
                value={filterText}
                onChange={handleChange}
                placeholder="Type to filter..."
                style={{ padding: '5px', borderRadius: '3px', border: '1px solid #ccc' }}
            />
        </div>
    );
};

export default FilterForm;
