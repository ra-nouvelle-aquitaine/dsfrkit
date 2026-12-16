import { ThemeProvider } from '@dsfrkit/react'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    {/* Thème clair / sombre : un seul ThemeProvider, à la racine */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
)
