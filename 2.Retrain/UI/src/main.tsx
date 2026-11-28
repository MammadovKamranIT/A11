import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PricePredictor from "./PricePredictor.jsx";
import AddData from "./AddData.jsx";
import "../Design.css";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
          <nav>
              <Link to="/">Predict</Link>  <Link to="/AddData">Add data</Link>
          </nav>

          <Routes>
              <Route path="/" element={<PricePredictor />} />
              <Route path="/AddData" element={<AddData />} />
          </Routes>
      </BrowserRouter>
  </StrictMode>,
)
