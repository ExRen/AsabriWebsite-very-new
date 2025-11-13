import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import DataTable from '../components/common/DataTable'
import ContactPanel from '../components/layout/ContactPanel'

const MitraRumahSakit = () => {
  const columns = [
    { header: 'No', accessor: 'no' },
    { header: 'Nama Rumah Sakit', accessor: 'name' },
    { header: 'Kota', accessor: 'city' },
    { header: 'Provinsi', accessor: 'province' },
    { header: 'Telepon', accessor: 'phone' },
    { 
      header: 'Tipe', 
      accessor: 'type',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          value === 'A' ? 'bg-green-100 text-green-700' : 
          value === 'B' ? 'bg-blue-100 text-blue-700' : 
          'bg-gray-100 text-gray-700'
        }`}>
          Tipe {value}
        </span>
      )
    }
  ]

  const data = [
    { no: 1, name: 'RS Pusat Angkatan Darat Gatot Soebroto', city: 'Jakarta', province: 'DKI Jakarta', phone: '(021) 3441008', type: 'A' },
    { no: 2, name: 'RS Pusat Angkatan Laut Dr. Mintohardjo', city: 'Jakarta', province: 'DKI Jakarta', phone: '(021) 3454009', type: 'A' },
    { no: 3, name: 'RS Pusat TNI AU Dr. Esnawan Antariksa', city: 'Jakarta', province: 'DKI Jakarta', phone: '(021) 8081811', type: 'A' },
    { no: 4, name: 'RS Bhayangkara Tk. I R. Said Sukanto', city: 'Jakarta', province: 'DKI Jakarta', phone: '(021) 8093288', type: 'A' },
    { no: 5, name: 'RS Tk. II Putri Hijau', city: 'Medan', province: 'Sumatera Utara', phone: '(061) 6610088', type: 'B' },
    { no: 6, name: 'RS Tk. II Pelamonia', city: 'Makassar', province: 'Sulawesi Selatan', phone: '(0411) 316544', type: 'B' },
    { no: 7, name: 'RS Bhayangkara Semarang', city: 'Semarang', province: 'Jawa Tengah', phone: '(024) 6710025', type: 'B' },
    { no: 8, name: 'RS Tk. II dr. Soepraoen', city: 'Malang', province: 'Jawa Timur', phone: '(0341) 362459', type: 'B' },
    { no: 9, name: 'RS Bhayangkara Surabaya', city: 'Surabaya', province: 'Jawa Timur', phone: '(031) 8292227', type: 'B' },
    { no: 10, name: 'RS Tk. II Udayana', city: 'Denpasar', province: 'Bali', phone: '(0361) 227911', type: 'B' },
  ]

  const filters = [
    { label: 'Tipe A', value: 'A' },
    { label: 'Tipe B', value: 'B' },
    { label: 'Tipe C', value: 'C' }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[
        { label: 'Informasi Perusahaan', path: '/informasi-perusahaan' },
        { label: 'Mitra Rumah Sakit', path: '/mitra-rumah-sakit' }
      ]} />
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Mitra Kerja Rumah Sakit
        </h1>
        <p className="text-gray-600">
          Gunakan pencarian atau filter di samping untuk menemukan lokasi layanan terdekat.
        </p>
      </div>

      <DataTable
        data={data}
        columns={columns}
        searchPlaceholder="Cari nama rumah sakit atau kota..."
        filters={filters}
        itemsPerPage={10}
      />

      <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h3 className="font-semibold mb-2">Informasi Penting</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Tunjukkan kartu peserta ASABRI saat mendaftar</li>
          <li>• Pastikan data peserta sudah terdaftar di sistem</li>
          <li>• Untuk informasi lebih lanjut, hubungi call center kami</li>
        </ul>
      </div>

      <ContactPanel />
    </div>
  )
}

export default MitraRumahSakit

