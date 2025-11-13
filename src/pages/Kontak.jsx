import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import { Phone, MessageCircle, AlertCircle, Mail, MapPin } from 'lucide-react'
import { CONTACT_INFO } from '../utils/constants'

const Kontak = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'Kontak & Pengaduan', path: '/kontak' }]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Kontak & Pengaduan</h1>
        <p className="text-gray-600 mt-2">
          Kami siap membantu Anda
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Hubungi Kami</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <Phone className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Call Center</h3>
            <p className="text-3xl font-bold text-blue-600 mb-2">
              {CONTACT_INFO.callCenter}
            </p>
            <p className="text-gray-600">{CONTACT_INFO.workingHours}</p>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <MessageCircle className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
            <p className="text-gray-600 mb-4">
              Hubungi kami via chat untuk pertanyaan cepat
            </p>
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
              Chat Sekarang
            </button>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Whistleblowing System</h3>
            <p className="text-gray-600 mb-4">
              Melihat hal yang tidak semestinya? Laporkan di sini.
            </p>
            <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
              Buat Laporan
            </button>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Informasi Kontak Lainnya</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <Mail className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-gray-600">{CONTACT_INFO.email}</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <MapPin className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold mb-2">Alamat Kantor Pusat</h3>
            <p className="text-gray-600 text-sm">{CONTACT_INFO.address}</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Lokasi Kami</h2>
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
          <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Google Maps Integration</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Kontak