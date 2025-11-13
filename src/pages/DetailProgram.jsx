import React from 'react'
import { useParams, Link } from 'react-router-dom'
import Breadcrumb from '../components/common/Breadcrumb'
import ContactPanel from '../components/layout/ContactPanel'
import { MAIN_PROGRAMS, ADDITIONAL_BENEFITS } from '../utils/constants'

const DetailProgram = () => {
  const { slug } = useParams()
  
  const allPrograms = [...MAIN_PROGRAMS, ...ADDITIONAL_BENEFITS]
  const program = allPrograms.find(p => p.slug === slug)

  if (!program) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl font-bold">Program tidak ditemukan</h1>
        <Link to="/layanan-peserta" className="text-blue-600 mt-4 inline-block">
          Kembali ke Layanan Peserta
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[
        { label: 'Layanan Peserta', path: '/layanan-peserta' },
        { label: program.title, path: `/program/${slug}` }
      ]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{program.title}</h1>
        <p className="text-xl text-gray-600">
          Program ini kami sediakan untuk mendukung masa tugas dan setelah purna tugas Anda.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-2xl font-bold mb-4">Tentang Program</h2>
            <div className="prose max-w-none">
              <p className="text-gray-600 mb-4">
                {program.title} adalah salah satu program unggulan ASABRI yang dirancang untuk 
                memberikan perlindungan dan manfaat optimal kepada peserta dan keluarganya.
              </p>
              <p className="text-gray-600 mb-4">
                Program ini telah membantu ribuan peserta dalam memenuhi kebutuhan dan 
                meningkatkan kesejahteraan mereka selama masa tugas maupun setelah purna tugas.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-4">Manfaat Program</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">✓</span>
                <span className="text-gray-600">Memberikan jaminan perlindungan finansial</span>
              </li>
              <li className="flex items-start">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">✓</span>
                <span className="text-gray-600">Proses klaim yang mudah dan cepat</span>
              </li>
              <li className="flex items-start">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">✓</span>
                <span className="text-gray-600">Dukungan layanan pelanggan 24/7</span>
              </li>
              <li className="flex items-start">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">✓</span>
                <span className="text-gray-600">Tersedia di seluruh jaringan kantor cabang</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 mb-6 sticky top-20">
            <h3 className="text-xl font-bold mb-4">Siapa yang dapat mengajukan?</h3>
            <ul className="space-y-2 text-sm text-gray-700 mb-6">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Anggota TNI Aktif
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Anggota Polri Aktif
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                PNS Kemhan/Polri
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Purnawirawan/Veteran
              </li>
            </ul>

            <div className="border-t border-blue-200 pt-4 mb-4">
              <h4 className="font-semibold mb-2">Dasar Hukum</h4>
              <p className="text-sm text-gray-600">PP No. 54 Tahun 2020</p>
            </div>

            <Link 
              to="/layanan-peserta"
              className="block w-full bg-blue-600 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Lihat dokumen yang harus disiapkan
            </Link>
            
            <Link 
              to="/FormulirPelayanan"
              className="block w-full bg-white text-blue-600 text-center px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition mt-3 border-2 border-blue-600"
            >
              Ajukan melalui formulir ini
            </Link>
          </div>
        </div>
      </div>

      <ContactPanel />
    </div>
  )
}

export default DetailProgram