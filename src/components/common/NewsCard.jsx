import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const NewsCard = ({ id, title, date, excerpt, image }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100">
      <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
        {image && (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        )}
      </div>
      <div className="p-6">
        <p className="text-sm text-blue-600 mb-2">{date}</p>
        <h3 className="font-semibold text-lg mb-3 line-clamp-2">{title}</h3>
        {excerpt && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{excerpt}</p>
        )}
        <Link 
          to={`/berita/${id}`}
          className="text-blue-600 font-medium flex items-center hover:text-blue-700 transition"
        >
          Baca selengkapnya <ChevronRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </div>
  )
}

export default NewsCard