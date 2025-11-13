import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const ProgramCard = ({ title, url, slug, description }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition border border-gray-100">
      <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
      {description && (
        <p className="text-gray-600 text-sm mb-4">{description}</p>
      )}
      <Link 
        to={slug ? `/program/${slug}` : url}
        className="text-blue-600 font-medium flex items-center hover:text-blue-700 transition"
      >
        Lihat detail <ChevronRight className="w-4 h-4 ml-1" />
      </Link>
    </div>
  )
}

export default ProgramCard