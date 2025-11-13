import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import DataTable from '../components/common/DataTable'
import ContactPanel from '../components/layout/ContactPanel'

const DaftarInformasiPublik = () => {
  const columns = [
    { header: 'No', accessor: 'no' },
    { header: 'Judul Informasi', accessor: 'title' },
    { header: 'Jenis Informasi', accessor: 'type' },
    { header: 'Tahun', accessor: 'year' },
    { 
      header: 'Aksi', 
      accessor: 'action',
      render: (value, row) => (
        <a 
          href={row.url} 
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          Lihat Detail
        </a>
      )
    }
  ]

  const data = [
    { no: 1, title: 'Laporan Keuangan Tahunan 2024', type: 'Berkala', year: '2024', url: '#' },
    { no: 2, title: 'Profil Perusahaan', type: 'Setiap Saat', year: '2024', url: '#' },
    { no: 3, title: 'Daftar Program dan Layanan', type: 'Setiap Saat', year: '2024', url: '#' },
    { no: 4, title: 'Laporan Tahunan 2023', type: 'Berkala', year: '2023', url: '#' },
    { no: 5, title: 'Struktur Organisasi', type: 'Setiap Saat', year: '2024', url: '#' },
    { no: 6, title: 'Kebijakan Tata Kelola', type: 'Berkala', year: '2024', url: '#' },
    { no: 7, title: 'Pengumuman Perubahan Tarif', type: 'Serta Merta', year: '2024', url: '#' },
    { no: 8, title: 'Daftar Mitra Rumah Sakit', type: 'Setiap Saat', year: '2024', url: '#' },
  ]

  const filters = [
    { label: 'Berkala', value: 'berkala' },
    { label: 'Setiap Saat', value: 'setiap-saat' },
    { label: 'Serta Merta', value: 'serta-merta' }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[
        { label: 'Informasi Publik', path: '/informasi-publik' },
        { label: 'Daftar Informasi Publik', path: '/daftar-informasi-publik' }
      ]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Daftar Informasi Publik (DIP)
        </h1>
        <p className="text-gray-600">
          Gunakan pencarian atau filter di samping untuk menemukan informasi yang Anda butuhkan.
        </p>
      </div>

      <DataTable
        data={data}
        columns={columns}
        searchPlaceholder="Cari judul informasi..."
        filters={filters}
        itemsPerPage={10}
      />

      <ContactPanel />
    </div>
  )
}

export default DaftarInformasiPublik