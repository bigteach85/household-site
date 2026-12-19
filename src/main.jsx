import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import OurStory from './OurStory.jsx'

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const isOurStory = path === '/our-story'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    {isOurStory ? <OurStory /> : <App />}
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
