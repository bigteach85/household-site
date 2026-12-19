import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import OurStory from './OurStory.jsx'

export function renderHome() {
  return renderToString(<App />)
}

export function renderStory() {
  return renderToString(<OurStory />)
}
