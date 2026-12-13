import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './styles/index.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (container.innerHTML.trim() && !container.innerHTML.includes('<!--app-html-->')) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
