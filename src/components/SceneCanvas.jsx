import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import CityScene from './scene/CityScene';

export default function SceneCanvas({ activeChapter, storyMode, reducedMotion, scrollProgressRef }) {
  return (
    <Canvas
      dpr={[1, 1.45]}
      shadows
      camera={{ position: [9.2, 7.0, 10.2], fov: 34 }}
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
