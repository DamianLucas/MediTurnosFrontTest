import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { MediTurnosApp } from './MediTurnosApp'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MediTurnosApp />
  </StrictMode>,
)
