import React from 'react'
import NewsCard from '../common/NewsCard'
import { NEWS_DATA } from '../../utils/constants'

const NewsSection = () => {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">
        Kabar dan kegiatan ASABRI
      </h2>
      <p className="text-gray-600 mb-8">
        Ikuti perkembangan layanan, kegiatan, dan cerita di lingkungan ASABRI.
      </p>
      
      <div className="grid md:grid-cols-3 gap-6">
        {NEWS_DATA.map((news) => (
          <NewsCard key={news.id} {...news} />
        ))}
      </div>
    </section>
  )
}

export default NewsSection