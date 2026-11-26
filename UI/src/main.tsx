import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import PricePredictor from "./Design.jsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PricePredictor/>
  </StrictMode>,
)
