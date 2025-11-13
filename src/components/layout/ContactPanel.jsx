import React from 'react'
import { Phone, MessageCircle, AlertCircle } from 'lucide-react'
import { CONTACT_INFO } from '../../utils/constants'

const ContactPanel = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 my-12">
      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
        Butuh bantuan sekarang?
      </h3>
      <p className="text-gray-600 mb-6">
        Tim layanan ASABRI siap membantu Anda di jam kerja.
      </p>
      
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <Phone className="w-8 h-8 text-blue-600 mb-3" />
          <h4 className="font-semibold mb-1">Call Center</h4>
          <p className="text-2xl font-bold text-blue-600">{CONTACT_INFO.callCenter}</p>
          <p className="text-sm text-gray-600 mt-2">{CONTACT_INFO.workingHours}</p>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <MessageCircle className="w-8 h-8 text-green-600 mb-3" />
          <h4 className="font-semibold mb-1">WhatsApp</h4>
          <p className="text-sm text-gray-600">Hubungi kami via chat</p>
          <button className="mt-3 text-green-600 font-medium text-sm hover:text-green-700">
            Chat Sekarang →
          </button>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <AlertCircle className="w-8 h-8 text-red-600 mb-3" />
          <h4 className="font-semibold mb-1">Whistleblowing</h4>
          <p className="text-sm text-gray-600">
            Melihat hal yang tidak semestinya? Laporkan di sini.
          </p>
          <button className="mt-3 text-red-600 font-medium text-sm hover:text-red-700">
            Buat Laporan →
          </button>
        </div>
      </div>
    </div>
  )
}

export default ContactPanel