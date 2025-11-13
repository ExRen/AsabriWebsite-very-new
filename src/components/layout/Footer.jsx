import React from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_INFO } from '../../utils/constants'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-xl mb-4">ASABRI</h3>
            <p className="text-gray-400 text-sm">
              Asuransi Sosial Angkatan Bersenjata Republik Indonesia
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/layanan-peserta" className="hover:text-white transition">
                  Formulir Pelayanan
                </Link>
              </li>
              <li>
                <Link to="/layanan-peserta" className="hover:text-white transition">
                  Program Pensiun
                </Link>
              </li>
              <li>
                <Link to="/layanan-peserta" className="hover:text-white transition">
                  Manfaat Tambahan
                </Link>
              </li>
              <li>
                <a href="/BukuInformasiProgramLayanan" className="hover:text-white transition">
                  Buku Informasi
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Informasi</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/informasi-perusahaan" className="hover:text-white transition">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/informasi-publik" className="hover:text-white transition">
                  Berita & Publikasi
                </Link>
              </li>
              <li>
                <Link to="/informasi-publik" className="hover:text-white transition">
                  Keterbukaan Informasi
                </Link>
              </li>
              <li>
                <a href="/TataKelolaPerusahaan" className="hover:text-white transition">
                  Tata Kelola
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Call Center: {CONTACT_INFO.callCenter}</li>
              <li>Email: {CONTACT_INFO.email}</li>
              <li>{CONTACT_INFO.workingHours}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {currentYear} PT ASABRI (Persero). All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link to="/informasi-publik" className="hover:text-white transition">
                Kebijakan Privasi
              </Link>
              <Link to="/informasi-publik" className="hover:text-white transition">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer