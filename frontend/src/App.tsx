import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import NotFound from './pages/NotFound'
import { useSEO } from './hooks/useSEO'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://maiuan.com/#org',
      name: 'maiuan',
      url: 'https://maiuan.com',
      description: 'Maiuan es una agencia de desarrollo web especializada en landing pages, sitios web y sistemas a medida para empresas. Convertimos visitantes en clientes mediante diseño, automatización e integración de herramientas digitales.',
      founder: { '@id': 'https://maiuan.com/#person' },
      sameAs: [
        'https://instagram.com/maiuan.ar',
        'https://linkedin.com/company/maiuan',
        'https://www.wikidata.org/wiki/Q140460423',
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://maiuan.com/#person',
      name: 'Isaac Jose Garcia Marquez',
      givenName: 'Isaac Jose',
      familyName: 'Garcia Marquez',
      jobTitle: 'Fundador & Desarrollador',
      worksFor: { '@id': 'https://maiuan.com/#org' },
      url: 'https://maiuan.com',
      sameAs: [
        'https://linkedin.com/company/maiuan',
        'https://www.wikidata.org/wiki/Q140460429',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://maiuan.com/#website',
      url: 'https://maiuan.com',
      name: 'maiuan',
      description: 'Maiuan es una agencia de desarrollo web especializada en landing pages, sitios web y sistemas a medida para empresas.',
      publisher: { '@id': 'https://maiuan.com/#org' },
      inLanguage: 'es-AR',
    },
  ],
}

function SEOByRoute() {
  const { pathname } = useLocation()
  useSEO(pathname)
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <SEOByRoute />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      {/* LazyMotion + `m` components: carga solo las features `domAnimation`
          (animaciones + variants + gestos hover/tap), ~15KB en vez del bundle
          `motion` completo (~45KB). `strict` prohíbe `motion.*` → todo el árbol
          usa `m.*`. No se usa drag/layout, por eso domAnimation y no domMax. */}
      <LazyMotion features={domAnimation} strict>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/servicios" element={<Landing />} />
          <Route path="/que-hacemos" element={<Landing />} />
          <Route path="/trabajos" element={<Landing />} />
          <Route path="/contacto" element={<Landing />} />
          <Route path="/faq" element={<Landing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LazyMotion>
    </BrowserRouter>
  )
}
