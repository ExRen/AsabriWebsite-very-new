import React, { useState } from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import ContactPanel from '../components/layout/ContactPanel'
import { PPID_INFO } from '../utils/constants'
import { Calendar, Clock, Zap, FileText, ChevronRight } from 'lucide-react'

const iconMap = { Calendar, Clock, Zap, FileText }

const InformasiPublik = () => {
  const [publicationTab, setPublicationTab] = useState('berita')
  
  const publicationTypes = ['berita', 'majalah', 'buletin', 'galeri']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Informasi Publik', path: '/informasi-publik' }]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Informasi Publik & PPID
        </h1>
        <p className="text-xl text-gray-600">Transparansi adalah komitmen kami.</p>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Keterbukaan Informasi Publik
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {PPID_INFO.map((info, idx) => {
            const Icon = iconMap[info.icon] || FileText
            return (
              <div 
                key={idx} 
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition border border-gray-100"
              >
                <Icon className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
                <p className="text-gray-600 mb-4">{info.desc}</p>
                <a 
                  href={info.url}
                  className="text-blue-600 font-medium flex items-center hover:text-blue-700"
                >
                  Akses <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Tata Kelola & Produk Hukum
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition border border-gray-100">
            <h3 className="text-xl font-semibold mb-2">Tata Kelola Perusahaan</h3>
            <p className="text-gray-600 mb-4">Prinsip GCG dan implementasinya</p>
            <a 
              href="/TataKelolaPerusahaan"
              className="text-blue-600 font-medium flex items-center hover:text-blue-700"
            >
              Lihat detail <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition border border-gray-100">
            <h3 className="text-xl font-semibold mb-2">Produk Hukum</h3>
            <p className="text-gray-600 mb-4">Peraturan dan regulasi yang berlaku</p>
            <a 
              href="http://peraturan.asabri.co.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-medium flex items-center hover:text-blue-700"
            >
              Akses portal <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Publikasi</h2>
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
          <div className="flex gap-4 mb-6 border-b overflow-x-auto">
            {publicationTypes.map(tab => (
              <button
                key={tab}
                onClick={() => setPublicationTab(tab)}
                className={`pb-3 px-4 font-medium capitalize whitespace-nowrap transition ${
                  publicationTab === tab
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-3"></div>
                <h4 className="font-semibold mb-2 capitalize">
                  Konten {publicationTab} #{i}
                </h4>
                <a 
                  href={`/${publicationTab}/${i}`}
                  className="text-blue-600 text-sm flex items-center hover:text-blue-700"
                >
                  Baca selengkapnya <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactPanel />
    </div>
  )
}

export default InformasiPublik