import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'maplibre-gl/dist/maplibre-gl.css';
import CityEngine from './CityEngine.jsx';
import './city-engine.css';

createRoot(document.getElementById('city-engine-root')).render(
  <StrictMode>
    <CityEngine />
  </StrictMode>,
);
