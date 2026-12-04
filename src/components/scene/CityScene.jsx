import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, PerspectiveCamera, Sparkles } from '@react-three/drei';
import { MathUtils, Spherical, Vector3 } from 'three';
import DioramaBase from './DioramaBase';
import Buildings from './Buildings';
import CityDetails from './CityDetails';
import DeliveryBag from './DeliveryBag';

const CAMERA_WAYPOINTS = [
  { progress: 0, position: [9.2, 7.0, 10.2], target: [0, 0.55, 0], fov: 34 },
  { progress: 0.19, position: [7.6, 5.5, 8.8], target: [-0.85, 0.55, -0.65], fov: 32.5 },
  { progress: 0.4, position: [-8.4, 5.8, 7.5], target: [0.85, 0.55, -1.05], fov: 32 },
  { progress: 0.6, position: [-8.7, 4.9, -6.8], target: [-0.8, 0.5, 0.8], fov: 31.5 },
  { progress: 0.8, position: [8.0, 4.7, -7.3], target: [0.9, 0.5, 0.75], fov: 31.5 },
  { progress: 1, position: [9.2, 7.0, 10.2], target: [0, 0.55, 0], fov: 36 },
];

function sampleCameraPose(progress) {
  const clampedProgress = MathUtils.clamp(progress, 0, 1);
  let rightIndex = 1;
  while (rightIndex < CAMERA_WAYPOINTS.length - 1 && clampedProgress > CAMERA_WAYPOINTS[rightIndex].progress) {
    rightIndex += 1;
  }

  const left = CAMERA_WAYPOINTS[rightIndex - 1];
  const right = CAMERA_WAYPOINTS[rightIndex];
  const segmentProgress = MathUtils.smoothstep(
    (clampedProgress - left.progress) / (right.progress - left.progress),
    0,
    1,
  );
  const interpolate = (start, end) => start + (end - start) * segmentProgress;

  return {
    position: left.position.map((value, index) => interpolate(value, right.position[index])),
    target: left.target.map((value, index) => interpolate(value, right.target[index])),
    fov: interpolate(left.fov, right.fov),
  };
}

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

function ScrollCameraJourney({ scrollProgressRef, controlsRef, reducedMotion }) {
  const cameraRef = useRef(null);
  const width = useThree((state) => state.size.width);
  const interactingRef = useRef(false);
  const orbitOffsetRef = useRef({ theta: 0, phi: 0, distanceScale: 1 });
  const scratchRef = useRef({
    basePosition: new Vector3(),
    baseTarget: new Vector3(),
    baseOffset: new Vector3(),
    desiredPosition: new Vector3(),
    baseSpherical: new Spherical(),
    desiredSpherical: new Spherical(),
  });

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return undefined;

    const handleStart = () => {
      interactingRef.current = true;
    };
    const handleEnd = () => {
      const camera = cameraRef.current;
      if (!camera) return;
      const progress = reducedMotion ? 0 : scrollProgressRef.current;
      const pose = sampleCameraPose(progress);
      const scale = width < 520 ? 1.15 : 1;
      const scratch = scratchRef.current;
      const baseTarget = scratch.baseTarget.set(...pose.target);
      const basePosition = scratch.basePosition.set(...pose.position).multiplyScalar(scale);
      const baseSpherical = scratch.baseSpherical.setFromVector3(scratch.baseOffset.subVectors(basePosition, baseTarget));
      const userSpherical = scratch.desiredSpherical.setFromVector3(
        scratch.desiredPosition.subVectors(camera.position, controls.target),
      );
      const thetaDifference = userSpherical.theta - baseSpherical.theta;

      orbitOffsetRef.current.theta = Math.atan2(Math.sin(thetaDifference), Math.cos(thetaDifference));
      orbitOffsetRef.current.phi = userSpherical.phi - baseSpherical.phi;
      orbitOffsetRef.current.distanceScale = MathUtils.clamp(userSpherical.radius / Math.max(baseSpherical.radius, 0.001), 0.7, 1.4);
      interactingRef.current = false;
    };

    controls.addEventListener('start', handleStart);
    controls.addEventListener('end', handleEnd);
    return () => {
      controls.removeEventListener('start', handleStart);
      controls.removeEventListener('end', handleEnd);
    };
  }, [controlsRef, reducedMotion, scrollProgressRef, width]);

  useFrame((state, delta) => {
    const camera = state.camera;
    cameraRef.current = camera;
    const controls = controlsRef.current;
    if (controls) controls.autoRotate = false;
    if (interactingRef.current) return;

    const progress = reducedMotion ? 0 : scrollProgressRef.current;
    const pose = sampleCameraPose(progress);
    const scale = width < 520 ? 1.15 : 1;
    const scratch = scratchRef.current;
    const orbitOffset = orbitOffsetRef.current;
    const baseTarget = scratch.baseTarget.set(...pose.target);
    const basePosition = scratch.basePosition.set(...pose.position).multiplyScalar(scale);
    const baseSpherical = scratch.baseSpherical.setFromVector3(scratch.baseOffset.subVectors(basePosition, baseTarget));
    const desiredSpherical = scratch.desiredSpherical.set(
      baseSpherical.radius * orbitOffset.distanceScale,
      MathUtils.clamp(baseSpherical.phi + orbitOffset.phi, 0.68, 1.32),
      baseSpherical.theta + orbitOffset.theta,
    );
    const desiredPosition = scratch.desiredPosition.setFromSpherical(desiredSpherical).add(baseTarget);
    const speed = reducedMotion ? 12 : 2.8;

    camera.position.x = MathUtils.damp(camera.position.x, desiredPosition.x, speed, delta);
    camera.position.y = MathUtils.damp(camera.position.y, desiredPosition.y, speed, delta);
    camera.position.z = MathUtils.damp(camera.position.z, desiredPosition.z, speed, delta);

    if (controls) {
      controls.target.x = MathUtils.damp(controls.target.x, baseTarget.x, speed, delta);
      controls.target.y = MathUtils.damp(controls.target.y, baseTarget.y, speed, delta);
      controls.target.z = MathUtils.damp(controls.target.z, baseTarget.z, speed, delta);
      controls.update();
    } else {
      camera.lookAt(baseTarget);
    }

    const nextFov = MathUtils.damp(camera.fov, pose.fov, speed, delta);
    if (Math.abs(camera.fov - nextFov) > 0.001) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
  }, -1);

  return null;
}

export default function CityScene({
  activeChapter = 1,
  storyMode = 'actual',
  reducedMotion = false,
  scrollProgressRef,
}) {
  const storyProgress = Math.min(4, Math.max(0, activeChapter - 1));
  const chapterActivity = [1, 0.84, 0.68, 0.48, 0.08];
  const activity = storyMode === 'actual' ? chapterActivity[storyProgress] : 1;
  const particleOpacity = storyMode === 'actual' ? [0.42, 0.37, 0.32, 0.25, 0.08][storyProgress] : 0.34;
  const controlsRef = useRef(null);

  return (
    <>
      <ResponsiveCameraRig />
      <ScrollCameraJourney
        scrollProgressRef={scrollProgressRef}
        controlsRef={controlsRef}
        reducedMotion={reducedMotion}
      />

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

      {/* Existing miniature city diorama; camera keyframes follow narrative scroll. */}
      <group position={[0, -0.35, 0]}>
        <DioramaBase />
        <Buildings />
        <CityDetails activeChapter={activeChapter} storyMode={storyMode} reducedMotion={reducedMotion} />
        <DeliveryBag reducedMotion={reducedMotion} />
        <Sparkles
          count={28}
          scale={[9.2, 3.2, 9.2]}
          position={[0, 1.5, 0]}
          size={1.6}
          speed={reducedMotion ? 0 : 0.22 * activity}
          opacity={particleOpacity}
          color="#ffe3a8"
        />
      </group>

      <OrbitControls
        ref={controlsRef}
        target={[0, 0.55, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={0.68}
        maxPolarAngle={1.32}
        autoRotate={false}
      />
    </>
  );
}
