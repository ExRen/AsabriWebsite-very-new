import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Beranda from './pages/Beranda'
import LayananPeserta from './pages/LayananPeserta'
import InformasiPerusahaan from './pages/InformasiPerusahaan'
import InformasiPublik from './pages/InformasiPublik'
import Kontak from './pages/Kontak'
import DetailProgram from './pages/DetailProgram'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/layanan-peserta" element={<LayananPeserta />} />
            <Route path="/informasi-perusahaan" element={<InformasiPerusahaan />} />
            <Route path="/informasi-publik" element={<InformasiPublik />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="/program/:slug" element={<DetailProgram />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App