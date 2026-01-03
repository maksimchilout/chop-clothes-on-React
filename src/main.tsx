import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootEL = document.getElementById('root')
if (!rootEL) {
  throw new Error('Root element not found')
}

const reactRoot = createRoot(rootEL)
reactRoot.render(
  <StrictMode>
    <App />
  </StrictMode>
)
