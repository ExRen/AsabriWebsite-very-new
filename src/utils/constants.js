export const CONTACT_INFO = {
  callCenter: '1500043',
  email: 'info@asabri.co.id',
  address: 'Gedung Menara Satu Sentra Kelapa Gading, Lantai 6-8, Jl. Boulevard Barat Raya, Kelapa Gading, Jakarta Utara 14240',
  workingHours: 'Senin - Jumat, 08:00 - 17:00 WIB'
}

export const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', path: '/' },
  { id: 'layanan', label: 'Layanan Peserta', path: '/layanan-peserta' },
  { id: 'perusahaan', label: 'Informasi Perusahaan', path: '/informasi-perusahaan' },
  { id: 'publik', label: 'Informasi Publik', path: '/informasi-publik' },
  { id: 'kontak', label: 'Kontak & Pengaduan', path: '/kontak' }
]

export const FORM_SERVICES = [
  { 
    title: 'Formulir Pelayanan', 
    desc: 'Isi dan kirim sesuai kebutuhan layanan Anda.', 
    url: '/FormulirPelayanan' 
  },
  { 
    title: 'Formulir PUM KPR', 
    desc: 'Dapatkan fasilitas pembiayaan rumah Anda.', 
    url: '/FormulirPUMKPR' 
  },
  { 
    title: 'Formulir Pajak', 
    desc: 'Gunakan saat Anda perlu pemotongan atau pelaporan pajak.', 
    url: '/FormulirPajak' 
  }
]

export const MAIN_PROGRAMS = [
  { title: 'Program Pensiun', url: '/Pensiun', slug: 'pensiun' },
  { title: 'Santunan', url: '/Santunan', slug: 'santunan' },
  { title: 'JKK - Jaminan Kecelakaan Kerja', url: '/page/17', slug: 'jkk' },
  { title: 'JKm - Jaminan Kematian', url: '/page/16', slug: 'jkm' },
  { title: 'THT - Tabungan Hari Tua', url: '/page/15', slug: 'tht' }
]

export const ADDITIONAL_BENEFITS = [
  { title: 'Beasiswa Pendidikan', url: '/page/225', slug: 'beasiswa' },
  { title: 'Bantuan Kesehatan', url: '/page/224', slug: 'kesehatan' },
  { title: 'Fasilitas Kredit', url: '/page/223', slug: 'kredit' },
  { title: 'Program Wisata', url: '/page/222', slug: 'wisata' },
  { title: 'Bantuan Perumahan', url: '/page/218', slug: 'perumahan' },
  { title: 'Santunan Tambahan', url: '/page/203', slug: 'santunan-tambahan' },
  { title: 'Program Kesejahteraan', url: '/page/202', slug: 'kesejahteraan' }
]

export const COMPANY_INFO = [
  { title: 'Sejarah', url: '/Sejarah', icon: 'BookOpen' },
  { title: 'Status dan Kedudukan', url: '/Status_dan_Kedudukan', icon: 'Building2' },
  { title: 'Visi dan Misi', url: '/VisidanMisi', icon: 'Target' },
  { title: 'Landasan Brand', url: '/LandasanBrand', icon: 'Palette' },
  { title: 'Struktur Organisasi', url: '/StrukturOrganisasi', icon: 'Network' },
  { title: 'Manajemen', url: '/Manajemen', icon: 'Users' },
  { title: 'Jaringan Layanan Kantor Cabang', url: '/JaringanLayananKantorCabang', icon: 'MapPin' },
  { title: 'Mitra Kerja Rumah Sakit', url: '/MitraKerjaRumahSakit', icon: 'Hospital' }
]

export const PPID_INFO = [
  { 
    title: 'Informasi Berkala', 
    desc: 'Informasi yang rutin kami sampaikan untuk publik.', 
    url: '/Informasiyangdiumumkansecaraberkala',
    icon: 'Calendar'
  },
  { 
    title: 'Informasi Setiap Saat', 
    desc: 'Minta kapan saja, kami siapkan.', 
    url: '/Informasiyangtersediasetiapsaat',
    icon: 'Clock'
  },
  { 
    title: 'Informasi Serta Merta', 
    desc: 'Informasi penting yang perlu segera Anda ketahui.', 
    url: '/Informasiyangdiumumkansecarasertamerta',
    icon: 'Zap'
  },
  { 
    title: 'Daftar Informasi Publik (DIP)', 
    desc: 'Lihat daftar lengkap informasi yang kami kelola.', 
    url: '/DaftarInformasiPublik',
    icon: 'FileText'
  }
]

export const NEWS_DATA = [
  { 
    id: 1,
    title: 'Peluncuran Program Layanan Baru 2025', 
    date: '1 November 2025',
    excerpt: 'ASABRI meluncurkan program layanan baru untuk meningkatkan kesejahteraan peserta.',
    image: '/images/news-1.jpg'
  },
  { 
    id: 2,
    title: 'Peningkatan Manfaat Pensiun Periode Q4', 
    date: '28 Oktober 2025',
    excerpt: 'Manfaat pensiun mengalami peningkatan sesuai dengan evaluasi berkala.',
    image: '/images/news-2.jpg'
  },
  { 
    id: 3,
    title: 'Kerjasama dengan Rumah Sakit Baru', 
    date: '25 Oktober 2025',
    excerpt: 'Perluasan jaringan layanan kesehatan untuk peserta ASABRI.',
    image: '/images/news-3.jpg'
  }
]