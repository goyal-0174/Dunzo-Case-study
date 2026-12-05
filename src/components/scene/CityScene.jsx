import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { MathUtils, Spherical, Vector3 } from 'three';
import BengaluruCity from './BengaluruCity';

const CAMERA_WAYPOINTS = [
  { progress: 0, position: [94, 92, 132], target: [0, 7, 0], fov: 43 },
  { progress: 0.18, position: [142, 75, 48], target: [16, 8, -12], fov: 41 },
  { progress: 0.39, position: [28, 70, -134], target: [-8, 7, -24], fov: 42 },
  { progress: 0.6, position: [-124, 66, -32], target: [8, 8, 2], fov: 41 },
  { progress: 0.81, position: [-24, 57, 130], target: [-9, 7, 11], fov: 40 },
  { progress: 1, position: [90, 88, 124], target: [0, 7, 0], fov: 44 },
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
      position={isCompact ? [108, 105, 146] : [94, 92, 132]}
      fov={isCompact ? 52 : 43}
      near={0.5}
      far={900}
    />
  );
}

function ScrollCameraJourney({ scrollProgressRef, controlsRef, reducedMotion }) {
  const cameraRef = useRef(null);
  const width = useThree((state) => state.size.width);
  const invalidate = useThree((state) => state.invalidate);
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
      const scale = width < 520 ? 1.08 : 1;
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

  useEffect(() => {
    const requestRender = () => invalidate();
    window.addEventListener('scroll', requestRender, { passive: true });
    return () => window.removeEventListener('scroll', requestRender);
  }, [invalidate]);

  useFrame((state, delta) => {
    const camera = state.camera;
    cameraRef.current = camera;
    const controls = controlsRef.current;
    if (controls) controls.autoRotate = false;
    if (interactingRef.current) return;

    const progress = reducedMotion ? 0 : scrollProgressRef.current;
    const pose = sampleCameraPose(progress);
    const isCompact = width < 520;
    const scale = isCompact ? 1.08 : 1;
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

    const nextFov = MathUtils.damp(camera.fov, pose.fov + (isCompact ? 9 : 0), speed, delta);
    if (Math.abs(camera.fov - nextFov) > 0.001) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }

    const targetStillMoving = controls && controls.target.distanceToSquared(baseTarget) > 0.0025;
    const cameraStillMoving = camera.position.distanceToSquared(desiredPosition) > 0.0025;
    const fovStillMoving = Math.abs(camera.fov - (pose.fov + (isCompact ? 9 : 0))) > 0.05;
    if (delta < 0.1 && (targetStillMoving || cameraStillMoving || fovStillMoving)) invalidate();
  }, -1);

  return null;
}

export default function CityScene({
  reducedMotion = false,
  scrollProgressRef,
}) {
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
          position={[80, 100, 60]}
          scale={[100, 70, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#ffbfa3"
          position={[68, 34, -82]}
          scale={[90, 48, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#8fb8ff"
          position={[-92, 72, -65]}
          scale={[100, 62, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.7}
          color="#00ffa4"
          position={[0, -45, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[65, 65, 1]}
        />
      </Environment>

      <color attach="background" args={['#879087']} />
      <fog attach="fog" args={['#879087', 205, 475]} />

      {/* Soft warm sky and cool urban ground bounce. */}
      <hemisphereLight args={['#f1e3cc', '#3c4c46', 1.05]} />

      {/* Directional light keeps the street grid legible while shadows add scale. */}
      <directionalLight
        position={[65, 120, 80]}
        color="#fff0d4"
        intensity={2.2}
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-bias={-0.0003}
        shadow-camera-left={-125}
        shadow-camera-right={125}
        shadow-camera-top={125}
        shadow-camera-bottom={-125}
        shadow-camera-near={1}
        shadow-camera-far={330}
      />

      <directionalLight position={[-90, 74, -72]} color="#9bb7ab" intensity={0.65} />

      <pointLight position={[0, 18, 38]} color="#ffd8a8" intensity={34} distance={110} decay={2} />

      <BengaluruCity reducedMotion={reducedMotion} />

      <OrbitControls
        ref={controlsRef}
        target={[0, 7, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={0.48}
        maxPolarAngle={1.42}
        autoRotate={false}
      />
    </>
  );
}
