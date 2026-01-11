import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Barber from './Barber.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Barber />
  </StrictMode>,
)
