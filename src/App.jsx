import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import CityScene from './components/scene/CityScene';
import dunzoLogo from './assets/dunzo-logo.png';
import './App.css';

function App() {
  return (
    <main className="website">
      <nav className="navbar">
        <div className="logo">
          <img src={dunzoLogo} alt="Dunzo" className="logo-img" />
        </div>
        <div className="nav-label">AN INTERACTIVE BUSINESS CASE</div>
        <div className="nav-year">2014 — 2025</div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">THE STORY OF A PROMISE</p>
          <h1>
            THE RISE<span>.</span>
            <br />
            THE PIVOT<span>.</span>
            <br />
            THE FALL<span>.</span>
          </h1>
          <p className="subtitle">
            One idea. A rapidly expanding network.
            A business model pushed to its limits.
          </p>
          <div className="scroll-hint">
            <span className="scroll-line"></span>
            THE STORY BEGINS
          </div>
        </div>

        <div className="hero-visual">
          <Canvas
            dpr={[1, 2]}
            shadows="soft"
            camera={{ position: [9.2, 7.0, 10.2], fov: 34 }}
            gl={{
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.04,
            }}
          >
            <CityScene />
          </Canvas>
          <div className="floating-tag tag-top">2014 · BENGALURU</div>
          <div className="floating-tag tag-bottom">ONE BIG IDEA</div>
        </div>
      </section>

      <footer className="footer">
        <span>AN INVESTIGATION INTO DUNZO</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </footer>
    </main>
  );
}

export default App;
