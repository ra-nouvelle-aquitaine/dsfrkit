import { ThemeProvider } from '@dsfrkit/react'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Nouveautes } from './Nouveautes'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ThemeProvider>
      <Nouveautes />
    </ThemeProvider>
  </React.StrictMode>
)
