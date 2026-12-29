import { useState, useCallback, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { IntroSequence } from './components/IntroSequence'
import { CustomCursor } from './components/CustomCursor'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ProductModal } from './components/ProductModal'
import { OrderModal } from './components/OrderModal'
import { GlobalSearchModal } from './components/GlobalSearchModal'
import { CookieBanner } from './components/CookieBanner'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'
import { CampaignsPage } from './pages/CampaignsPage'
import { ServicesPage } from './pages/ServicesPage'
import { RestaurantsPage } from './pages/RestaurantsPage'
import { InstitutionalPage } from './pages/InstitutionalPage'
import { ContactPage } from './pages/ContactPage'
import { LegalPage } from './pages/LegalPage'
import type { Product } from './data/products'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

export function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return sessionStorage.getItem('mequi_intro_seen') !== '1'
    } catch {
      return true
    }
  })

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [orderOpen, setOrderOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
    try {
      sessionStorage.setItem('mequi_intro_seen', '1')
    } catch {
      // ignore storage errors
    }
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen bg-[#151515] text-white grain-overlay">
        <CustomCursor />

        {showIntro && <IntroSequence onComplete={handleIntroComplete} />}

        <Header
          onOpenOrder={() => setOrderOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main>
          <Routes>
            <Route path="/" element={<HomePage onSelectProduct={setSelectedProduct} />} />

            {/* Cardápio & 14 categorias */}
            <Route path="/cardapio" element={<MenuPage onSelectProduct={setSelectedProduct} />} />
            <Route path="/cardapio/:categoria" element={<MenuPage onSelectProduct={setSelectedProduct} />} />

            {/* Campanhas & Destaques */}
            <Route path="/lancamentos" element={<CampaignsPage mode="lancamentos" />} />
            <Route path="/mclanche-feliz" element={<CampaignsPage mode="mclanche-feliz" />} />
            <Route path="/mequi-box" element={<CampaignsPage mode="mequi-box" />} />
            <Route path="/ofertas" element={<CampaignsPage mode="ofertas" />} />

            {/* Serviços */}
            <Route path="/app" element={<ServicesPage mode="app" />} />
            <Route path="/meu-mequi" element={<ServicesPage mode="meu-mequi" />} />
            <Route path="/mcdelivery" element={<ServicesPage mode="mcdelivery" />} />
            <Route path="/peca-e-retire" element={<ServicesPage mode="peca-e-retire" />} />

            {/* Restaurantes */}
            <Route path="/restaurantes" element={<RestaurantsPage />} />

            {/* Institucional */}
            <Route path="/quem-somos" element={<InstitutionalPage slug="quem-somos" />} />
            <Route path="/franquias" element={<InstitutionalPage slug="franquias" />} />
            <Route path="/trabalhe-conosco" element={<InstitutionalPage slug="trabalhe-conosco" />} />
            <Route path="/sustentabilidade" element={<InstitutionalPage slug="sustentabilidade" />} />
            <Route path="/publicidade-responsavel" element={<InstitutionalPage slug="publicidade-responsavel" />} />
            <Route path="/portas-abertas" element={<InstitutionalPage slug="portas-abertas" />} />

            {/* Atendimento & Legal */}
            <Route path="/contato" element={<ContactPage />} />
            <Route path="/privacidade" element={<LegalPage mode="privacidade" />} />
            <Route path="/termos" element={<LegalPage mode="termos" />} />
            <Route path="/cookies" element={<LegalPage mode="cookies" />} />

            {/* Fallback */}
            <Route path="*" element={<HomePage onSelectProduct={setSelectedProduct} />} />
          </Routes>
        </main>

        <Footer />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onSelectProduct={setSelectedProduct}
        />

        <OrderModal open={orderOpen} onClose={() => setOrderOpen(false)} />
        <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        <CookieBanner />
      </div>
    </BrowserRouter>
  )
}

export default App
