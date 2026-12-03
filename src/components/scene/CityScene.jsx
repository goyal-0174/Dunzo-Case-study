import { useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, PerspectiveCamera, Sparkles } from '@react-three/drei';
import DioramaBase from './DioramaBase';
import Buildings from './Buildings';
import CityDetails from './CityDetails';
import DeliveryBag from './DeliveryBag';

function ResponsiveCameraRig() {
  const width = useThree((state) => state.size.width);
  const isCompact = width < 520;

  return (
    <PerspectiveCamera
      makeDefault
      position={isCompact ? [10.8, 8.2, 11.8] : [9.2, 7.0, 10.2]}
      fov={isCompact ? 36 : 34}
      near={0.1}
      far={100}
    />
  );
}

export default function CityScene() {
  return (
    <>
      <ResponsiveCameraRig />

      {/* Procedural Studio & Golden-Hour Reflections (zero external HDRI fetches) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#ffe3b8"
          position={[8, 10, 6]}
          scale={[10, 10, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#ffbfa3"
          position={[6, 3, -8]}
          scale={[8, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#8fb8ff"
          position={[-8, 6, -6]}
          scale={[10, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.7}
          color="#00ffa4"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
        />
      </Environment>

      {/* Soft Warm Sky / Cool Twilight Ground Bounce */}
      <hemisphereLight args={['#ffe8cc', '#2a374a', 0.85]} />

      {/* Golden-Hour Key Light Casting Crisp Architectural Shadows */}
      <directionalLight
        position={[9, 13, 7]}
        color="#fff0d4"
        intensity={2.25}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-7.5}
        shadow-camera-right={7.5}
        shadow-camera-top={7.5}
        shadow-camera-bottom={-7.5}
        shadow-camera-near={1}
        shadow-camera-far={30}
      />

      {/* Cool Twilight Rim Light for Depth & Silhouette Separation */}
      <directionalLight position={[-8, 6, -7]} color="#99beff" intensity={0.85} />

      {/* Gentle Warm Front Fill for Foreground Shopfronts */}
      <pointLight position={[0, 3.8, 4.8]} color="#ffd8a8" intensity={6.5} distance={15} decay={2} />

      {/* Miniature City Diorama Layers (structured for future scroll choreography) */}
      <group position={[0, -0.35, 0]}>
        <DioramaBase />
        <Buildings />
        <CityDetails />
        <DeliveryBag />
        <Sparkles
          count={28}
          scale={[9.2, 3.2, 9.2]}
          position={[0, 1.5, 0]}
          size={1.6}
          speed={0.22}
          opacity={0.42}
          color="#ffe3a8"
        />
      </group>

      <OrbitControls
        target={[0, 0.55, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={0.68}
        maxPolarAngle={1.32}
        autoRotate
        autoRotateSpeed={0.32}
      />
    </>
  );
}
