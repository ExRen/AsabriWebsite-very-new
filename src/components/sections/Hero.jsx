import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Layanan ASABRI kini lebih dekat.
        </h1>
        <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
          Pilih kebutuhan Anda, kami siapkan langkahnya.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/layanan-peserta"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
          >
            Akses formulir sekarang
          </Link>
          <Link 
            to="/layanan-peserta"
            className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400 transition border-2 border-blue-400"
          >
            Lihat program dan persyaratan
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Hero