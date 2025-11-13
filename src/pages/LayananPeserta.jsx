import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import ServiceCard from '../components/common/ServiceCard'
import ProgramCard from '../components/common/ProgramCard'
import ContactPanel from '../components/layout/ContactPanel'
import { FORM_SERVICES, MAIN_PROGRAMS, ADDITIONAL_BENEFITS } from '../utils/constants'

const LayananPeserta = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Layanan Peserta', path: '/layanan-peserta' }]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Layanan Peserta</h1>
        <p className="text-gray-600 mt-2">
          Akses formulir, program, dan manfaat untuk kebutuhan Anda
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Formulir</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {FORM_SERVICES.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Buku & Referensi</h2>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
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
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Program Utama</h2>
        <p className="text-gray-600 mb-6">
          Program ini kami sediakan untuk mendukung masa tugas dan setelah purna tugas Anda.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MAIN_PROGRAMS.map((program, idx) => (
            <ProgramCard key={idx} {...program} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Program & Manfaat Tambahan
        </h2>
        <p className="text-gray-600 mb-6">
          Manfaat tambahan untuk meningkatkan kesejahteraan Anda dan keluarga.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADDITIONAL_BENEFITS.map((benefit, idx) => (
            <ProgramCard key={idx} {...benefit} />
          ))}
        </div>
      </section>

      <ContactPanel />
    </div>
  )
}

export default LayananPeserta