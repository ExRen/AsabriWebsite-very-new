import React from 'react'
import ServiceCard from '../common/ServiceCard'
import { FORM_SERVICES } from '../../utils/constants'

const QuickAccess = () => {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-3 text-gray-900">
        Mulai dari kebutuhan paling sering
      </h2>
      <p className="text-gray-600 mb-8 max-w-3xl">
        Formulir, informasi program, dan manfaat tambahan kami kumpulkan di satu tempat 
        agar Anda tidak perlu mencari ke banyak halaman.
      </p>
      
      <div className="grid md:grid-cols-3 gap-6">
        {FORM_SERVICES.map((service, idx) => (
          <ServiceCard key={idx} {...service} />
        ))}
      </div>
      
      <div className="mt-6">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
          <h3 className="text-xl font-semibold mb-2">Buku Informasi Program Layanan</h3>
          <p className="text-gray-600 mb-4">
            Panduan lengkap tentang program dan layanan ASABRI
          </p>
          <a 
            href="/BukuInformasiProgramLayanan" 
            className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700"
          >
            Download Buku →
          </a>
        </div>
      </div>
    </section>
  )
}

export default QuickAccess