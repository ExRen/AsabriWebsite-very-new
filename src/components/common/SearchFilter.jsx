import React, { useState } from 'react'
import { Search, Filter, X } from 'lucide-react'

const SearchFilter = ({ 
  onSearch, 
  onFilter, 
  placeholder = "Cari...", 
  filters = [] 
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [activeFilters, setActiveFilters] = useState([])

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  const toggleFilter = (filter) => {
    const newFilters = activeFilters.includes(filter)
      ? activeFilters.filter(f => f !== filter)
      : [...activeFilters, filter]
    
    setActiveFilters(newFilters)
    onFilter(newFilters)
  }

  return (
    <div className="mb-6">
      <div className="flex gap-4 mb-4">
        <div className="flex-grow relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder={placeholder}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        {filters.length > 0 && (
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
          >
            <Filter className="w-5 h-5" />
            Filter
          </button>
        )}
      </div>

      {showFilters && filters.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-sm">Filter</h4>
            {activeFilters.length > 0 && (
              <button
                onClick={() => {
                  setActiveFilters([])
                  onFilter([])
                }}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Reset
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => toggleFilter(filter.value)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  activeFilters.includes(filter.value)
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-gray-300 hover:border-blue-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchFilter