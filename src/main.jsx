import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '../idea-manager.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
