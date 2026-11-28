import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import Nav from './components/Nav.tsx'
import Footer from './components/Footer.tsx'
import App from './App.tsx'
import './index.css'

const container = document.getElementById('root')!

const page = (
  <StrictMode>
    <Nav/>
    <App />
    <Footer/>
  </StrictMode>
)

// Si la pagina ya viene con el HTML generado en el build, solo se "activa".
// Si no (modo desarrollo), se dibuja desde cero.
if (container.hasChildNodes()) {
  hydrateRoot(container, page)
} else {
  createRoot(container).render(page)
}
