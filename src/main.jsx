import React from 'react'
import { createRoot } from 'react-dom/client'
import BitRealEstateDashboard from './BitRealEstateDashboard'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BitRealEstateDashboard />
  </React.StrictMode>
)
