export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('id-ID', options)
}

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substr(0, maxLength) + '...'
}

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export const generateBreadcrumb = (pathname) => {
  const paths = pathname.split('/').filter(Boolean)
  return paths.map((path, index) => ({
    label: path.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    path: '/' + paths.slice(0, index + 1).join('/')
  }))
}