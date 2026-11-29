import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './app/App'
import './styles.css'

// L'icône suit la base du build : racine sur Freebuff Sites, /<depot>/ sur
// GitHub Pages. En dur dans index.html, elle pointait sur la racine du domaine
// et renvoyait un 404.
const icon = document.createElement('link')
icon.rel = 'icon'
icon.type = 'image/svg+xml'
icon.href = `${import.meta.env.BASE_URL}favicon.svg`
document.head.append(icon)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
