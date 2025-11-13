import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import ContactPanel from '../components/layout/ContactPanel'
import { COMPANY_INFO } from '../utils/constants'
import { BookOpen, Building2, Target, Palette, Network, Users, MapPin } from 'lucide-react'

const InformasiPerusahaan = () => {
  const iconMap = {
    BookOpen,
    Building2,
    Target,
    Palette,
    Network,
    Users,
    MapPin,
    Hospital
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Informasi Perusahaan', path: '/informasi-perusahaan' }]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Informasi Perusahaan</h1>
        <p className="text-gray-600 mt-2">Kenali lebih dalam tentang ASABRI</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {COMPANY_INFO.map((info, idx) => {
          const IconComponent = iconMap[info.icon] || BookOpen
          return (
            <a key={idx} href={info.url} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition border border-gray-100 group">
              <IconComponent className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition" />
              <h3 className="font-semibold mb-2">{info.title}</h3>
              <span className="text-blue-600 text-sm font-medium">Lihat →</span>
            </a>
          )
        })}
      </div>

      <ContactPanel />
    </div>
  )
}

export default InformasiPerusahaan