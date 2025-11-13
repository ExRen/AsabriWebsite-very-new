import React from 'react'
import { ChevronRight } from 'lucide-react'

const ServiceCard = ({ title, desc, url }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition border border-gray-100 h-full flex flex-col">
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{desc}</p>
      <a 
        href={url} 
        className="text-blue-600 font-medium flex items-center hover:text-blue-700 transition"
      >
        Akses <ChevronRight className="w-4 h-4 ml-1" />
      </a>
    </div>
  )
}

export default ServiceCard