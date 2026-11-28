import { renderToString } from 'react-dom/server'
import Nav from './components/Nav'
import Footer from './components/Footer'
import App from './App'

// Se ejecuta solo durante el build: genera el HTML real de la pagina
export function render(): string {
  return renderToString(
    <>
      <Nav />
      <App />
      <Footer />
    </>
  )
}
