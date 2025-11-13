# ASABRI Portal Publik

Portal website resmi PT ASABRI (Persero) - Redesign 2025

## Tech Stack

- **React 18** - UI Library
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build Tool

## Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure
```
asabri-portal/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── common/      # Reusable components
│   │   ├── layout/      # Layout components
│   │   └── sections/    # Page sections
│   ├── pages/           # Page components
│   ├── utils/           # Utilities & constants
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI/UX with Tailwind CSS
- ✅ Component-based architecture
- ✅ SEO friendly
- ✅ Fast performance with Vite
- ✅ Accessible navigation
- ✅ Search & filter functionality

## Key Pages

1. **Beranda** - Homepage with hero section and quick access
2. **Layanan Peserta** - Service forms and programs
3. **Informasi Perusahaan** - Company information
4. **Informasi Publik** - Public information & PPID
5. **Kontak & Pengaduan** - Contact and complaint system

## Business Requirements

Sesuai dengan BRS versi 1.1:
- BR-01: ✅ Semua formulir tersedia di Layanan Peserta
- BR-02: ✅ Program dan manfaat tambahan dapat diakses
- BR-03: ✅ Halaman PPID tersedia di Informasi Publik
- BR-04: ✅ Tata Kelola dan link peraturan tersedia
- BR-05: ✅ Kontak resmi dalam satu komponen
- BR-06: ✅ Publikasi dapat diakses dari satu halaman
- BR-07: ✅ URL tetap dapat diakses

## Development

### Adding New Components
```javascript
// src/components/common/MyComponent.jsx
import React from 'react'

const MyComponent = ({ prop1, prop2 }) => {
  return (
    <div className="...">
      {/* Your component */}
    </div>
  )
}

export default MyComponent
```

### Adding New Pages
```javascript
// src/pages/NewPage.jsx
import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import ContactPanel from '../components/layout/ContactPanel'

const NewPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumb items={[{ label: 'New Page', path: '/new-page' }]} />
      {/* Page content */}
      <ContactPanel />
    </div>
  )
}

export default NewPage
```

Then add route in `App.jsx`:
```javascript
<Route path="/new-page" element={<NewPage />} />
```

## Deployment
```bash
# Build
npm run build

# Output will be in /dist folder
# Upload to your hosting service
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 PT ASABRI (Persero). All rights reserved.
```

## 12. Environment Variables (Optional)

**`.env.example`**
```
VITE_API_URL=https://api.asabri.co.id
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
VITE_WA_NUMBER=628xxx