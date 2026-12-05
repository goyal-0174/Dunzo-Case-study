import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import CityScene from './scene/CityScene';

function configureRenderer({ gl }) {
  gl.shadowMap.autoUpdate = false;
  gl.shadowMap.needsUpdate = true;
}

export default function SceneCanvas({ activeChapter, storyMode, reducedMotion, scrollProgressRef }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.45]}
      shadows
      onCreated={configureRenderer}
      camera={{ position: [94, 92, 132], fov: 43, near: 0.5, far: 900 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
        powerPreference: 'high-performance',
      }}
    >
      <CityScene
        activeChapter={activeChapter}
        storyMode={storyMode}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
      />
    </Canvas>
  );
}
