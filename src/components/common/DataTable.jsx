import React, { useState } from 'react'
import SearchFilter from './SearchFilter'

const DataTable = ({ 
  data, 
  columns, 
  searchPlaceholder = "Cari...",
  filters = [],
  itemsPerPage = 10 
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilters, setActiveFilters] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  // Filter data
  const filteredData = data.filter(item => {
    const matchesSearch = Object.values(item).some(value =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
    
    const matchesFilters = activeFilters.length === 0 || 
      activeFilters.some(filter => {
        // Custom filter logic based on your data structure
        return true
      })

    return matchesSearch && matchesFilters
  })

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedData = filteredData.slice(startIndex, endIndex)

  return (
    <div>
      <SearchFilter
        onSearch={setSearchTerm}
        onFilter={setActiveFilters}
        placeholder={searchPlaceholder}
        filters={filters}
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {columns.map((column, idx) => (
                  <th 
                    key={idx}
                    className="px-6 py-4 text-left text-sm font-semibold text-gray-700"
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedData.length > 0 ? (
                paginatedData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    {columns.map((column, colIdx) => (
                      <td 
                        key={colIdx}
                        className="px-6 py-4 text-sm text-gray-600"
                      >
                        {column.render 
                          ? column.render(row[column.accessor], row)
                          : row[column.accessor]
                        }
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td 
                    colSpan={columns.length}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Tidak ada data yang ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Menampilkan {startIndex + 1} - {Math.min(endIndex, filteredData.length)} dari {filteredData.length} data
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sebelumnya
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DataTable