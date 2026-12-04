import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { PALETTE, STREETLIGHTS, TREES, VEHICLES } from '../../data/cityLayout';

const FOLIAGE_COLORS = {
  emerald: [PALETTE.foliageEmerald, PALETTE.foliageSage],
  sage: [PALETTE.foliageSage, PALETTE.grassLight],
  olive: [PALETTE.foliageOlive, PALETTE.foliageSage],
  jacaranda: [PALETTE.jacaranda, '#b9a3de'],
};

function pointOnRoundedSquare(halfSize, radius, progress) {
  const u = ((progress % 1) + 1) % 1;
  const straight = 2 * (halfSize - radius);
  const arc = (Math.PI / 2) * radius;
  const sideLen = straight + arc;
  const total = 4 * sideLen;
  let dist = u * total;

  const side = Math.floor(dist / sideLen);
  dist -= side * sideLen;

  const inner = halfSize - radius;
  let lx = 0;
  let lz = 0;

  if (dist <= straight) {
    const s = -inner + dist;
    if (side === 0) {
      lx = s;
      lz = -halfSize;
    } else if (side === 1) {
      lx = halfSize;
      lz = s;
    } else if (side === 2) {
      lx = -s;
      lz = halfSize;
    } else {
      lx = -halfSize;
      lz = -s;
    }
  } else {
    const theta = ((dist - straight) / arc) * (Math.PI / 2);
    if (side === 0) {
      lx = inner + Math.sin(theta) * radius;
      lz = -inner - Math.cos(theta) * radius;
    } else if (side === 1) {
      lx = inner + Math.cos(theta) * radius;
      lz = inner + Math.sin(theta) * radius;
    } else if (side === 2) {
      lx = -inner - Math.sin(theta) * radius;
      lz = inner + Math.cos(theta) * radius;
    } else {
      lx = -inner - Math.cos(theta) * radius;
      lz = -inner - Math.sin(theta) * radius;
    }
  }

  return { x: lx, z: lz };
}

function MiniatureTree({ position, scale = 1, variant = 'emerald', phase = 0, reducedMotion = false }) {
  const canopyRef = useRef();
  const [primary, highlight] = FOLIAGE_COLORS[variant] || FOLIAGE_COLORS.emerald;

  useFrame(({ clock }) => {
    if (canopyRef.current && !reducedMotion) {
      const t = clock.elapsedTime;
      canopyRef.current.rotation.z = Math.sin(t * 0.9 + phase) * 0.035;
      canopyRef.current.rotation.x = Math.cos(t * 0.7 + phase) * 0.025;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Tree Planter Ring */}
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <cylinderGeometry args={[0.11, 0.12, 0.03, 12]} />
        <meshStandardMaterial color={PALETTE.pavementEdge} roughness={0.85} />
      </mesh>
      {/* Trunk */}
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.042, 0.24, 10]} />
        <meshStandardMaterial color={PALETTE.trunk} roughness={0.85} />
      </mesh>
      {/* Layered Canopy */}
      <group ref={canopyRef} position={[0, 0.24, 0]}>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.17, 14, 12]} />
          <meshStandardMaterial color={primary} roughness={0.86} />
        </mesh>
        <mesh position={[0.08, 0.02, 0.06]} castShadow>
          <sphereGeometry args={[0.115, 12, 10]} />
          <meshStandardMaterial color={highlight} roughness={0.84} />
        </mesh>
        <mesh position={[-0.08, 0.03, -0.05]} castShadow>
          <sphereGeometry args={[0.11, 12, 10]} />
          <meshStandardMaterial color={primary} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.16, 0]} castShadow>
          <sphereGeometry args={[0.1, 12, 10]} />
          <meshStandardMaterial color={highlight} roughness={0.84} />
        </mesh>
      </group>
    </group>
  );
}

function Streetlight({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Base */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.03, 0.038, 0.04, 10]} />
        <meshStandardMaterial color={PALETTE.metalDark} metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Slender Post */}
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.013, 0.018, 0.42, 10]} />
        <meshStandardMaterial color={PALETTE.metalDark} metalness={0.55} roughness={0.38} />
      </mesh>
      {/* Arm extending over street */}
      <mesh position={[0, 0.44, 0.055]} rotation={[0.35, 0, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.12, 8]} />
        <meshStandardMaterial color={PALETTE.metalDark} metalness={0.55} roughness={0.38} />
      </mesh>
      {/* Warm Lantern Globe */}
      <mesh position={[0, 0.455, 0.1]}>
        <sphereGeometry args={[0.034, 12, 10]} />
        <meshStandardMaterial
          color="#ffe6a3"
          emissive="#ffbe55"
          emissiveIntensity={1.9}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function DunzoScooterMesh({ color }) {
  return (
    <group>
      {/* Wheels */}
      <mesh position={[0, 0.032, 0.085]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 0.024, 12]} />
        <meshStandardMaterial color="#1d2226" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.032, -0.085]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 0.024, 12]} />
        <meshStandardMaterial color="#1d2226" roughness={0.7} />
      </mesh>
      {/* Scooter Body */}
      <RoundedBox args={[0.075, 0.055, 0.19]} radius={0.018} smoothness={2} position={[0, 0.068, 0]} castShadow>
        <meshStandardMaterial color={color} roughness={0.35} />
      </RoundedBox>
      {/* Front Fairing & Handlebar */}
      <RoundedBox args={[0.065, 0.1, 0.045]} radius={0.015} smoothness={2} position={[0, 0.11, 0.068]} castShadow>
        <meshStandardMaterial color={PALETTE.warmWhite} roughness={0.4} />
      </RoundedBox>
      {/* Headlight */}
      <mesh position={[0, 0.12, 0.092]}>
        <sphereGeometry args={[0.014, 10, 8]} />
        <meshStandardMaterial color="#fff3c4" emissive="#ffd97a" emissiveIntensity={2.2} />
      </mesh>
      {/* Rider Torso & Helmet */}
      <mesh position={[0, 0.135, 0.008]} castShadow>
        <capsuleGeometry args={[0.024, 0.045, 6, 10]} />
        <meshStandardMaterial color="#27323a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.195, 0.014]} castShadow>
        <sphereGeometry args={[0.028, 12, 10]} />
        <meshStandardMaterial color={PALETTE.dunzoGlow} roughness={0.3} />
      </mesh>
      {/* Miniature Dunzo Delivery Box on Rear */}
      <RoundedBox args={[0.078, 0.072, 0.072]} radius={0.01} smoothness={2} position={[0, 0.125, -0.068]} castShadow>
        <meshStandardMaterial color={PALETTE.dunzoMint} roughness={0.32} />
      </RoundedBox>
    </group>
  );
}

function AutoRickshawMesh({ color }) {
  return (
    <group>
      {/* 3 Wheels */}
      <mesh position={[0, 0.032, 0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 0.024, 12]} />
        <meshStandardMaterial color="#1d2226" roughness={0.7} />
      </mesh>
      {[-0.065, 0.065].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 0.032, -0.075]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.024, 12]} />
          <meshStandardMaterial color="#1d2226" roughness={0.7} />
        </mesh>
      ))}
      {/* Green Lower Body */}
      <RoundedBox args={[0.145, 0.08, 0.23]} radius={0.02} smoothness={2} position={[0, 0.075, 0]} castShadow>
        <meshStandardMaterial color="#276e4d" roughness={0.45} />
      </RoundedBox>
      {/* Iconic Yellow Soft-Top Canopy */}
      <RoundedBox args={[0.14, 0.09, 0.18]} radius={0.025} smoothness={2} position={[0, 0.145, -0.015]} castShadow>
        <meshStandardMaterial color={color} roughness={0.5} />
      </RoundedBox>
      {/* Windshield & Headlight */}
      <mesh position={[0, 0.135, 0.088]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[0.1, 0.05, 0.01]} />
        <meshStandardMaterial color="#cfe6f5" roughness={0.15} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.08, 0.118]}>
        <sphereGeometry args={[0.015, 10, 8]} />
        <meshStandardMaterial color="#fff3c4" emissive="#ffd97a" emissiveIntensity={2.0} />
      </mesh>
    </group>
  );
}

function CompactCarMesh({ color }) {
  return (
    <group>
      {/* Wheels */}
      {[-0.075, 0.075].map((xPos) =>
        [-0.085, 0.085].map((zPos) => (
          <mesh key={`${xPos}-${zPos}`} position={[xPos, 0.032, zPos]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.032, 0.032, 0.022, 12]} />
            <meshStandardMaterial color="#1d2226" roughness={0.7} />
          </mesh>
        ))
      )}
      {/* Lower Car Body */}
      <RoundedBox args={[0.155, 0.068, 0.28]} radius={0.022} smoothness={2} position={[0, 0.068, 0]} castShadow>
        <meshStandardMaterial color={color} roughness={0.38} metalness={0.12} />
      </RoundedBox>
      {/* Cabin */}
      <RoundedBox args={[0.132, 0.062, 0.155]} radius={0.02} smoothness={2} position={[0, 0.12, -0.01]} castShadow>
        <meshStandardMaterial color={PALETTE.warmWhite} roughness={0.32} />
      </RoundedBox>
      {/* Headlights */}
      {[-0.048, 0.048].map((xPos, idx) => (
        <mesh key={`hl-${idx}`} position={[xPos, 0.07, 0.142]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial color="#fff3c4" emissive="#ffd97a" emissiveIntensity={2.0} />
        </mesh>
      ))}
      {/* Taillights */}
      {[-0.048, 0.048].map((xPos, idx) => (
        <mesh key={`tl-${idx}`} position={[xPos, 0.072, -0.142]}>
          <sphereGeometry args={[0.011, 8, 8]} />
          <meshStandardMaterial color="#ff5e5e" emissive="#ff3b3b" emissiveIntensity={1.4} />
        </mesh>
      ))}
    </group>
  );
}

function AnimatedVehicle({ vehicle, activity = 1, reducedMotion = false }) {
  const ref = useRef();
  const progressRef = useRef(vehicle.offset);

  useFrame(({ delta }) => {
    if (!ref.current) return;
    if (!reducedMotion) {
      progressRef.current += Math.min(delta, 0.05) * vehicle.speed * 0.25 * vehicle.direction * activity;
    }
    const t = progressRef.current;
    const curr = pointOnRoundedSquare(vehicle.halfSize, vehicle.radius, t);
    const next = pointOnRoundedSquare(
      vehicle.halfSize,
      vehicle.radius,
      t + 0.002 * vehicle.direction
    );

    ref.current.position.set(curr.x, -0.065, curr.z);
    ref.current.rotation.y = Math.atan2(next.x - curr.x, next.z - curr.z);
  });

  return (
    <group ref={ref}>
      {vehicle.type === 'scooter' && <DunzoScooterMesh color={vehicle.color} />}
      {vehicle.type === 'auto' && <AutoRickshawMesh color={vehicle.color} />}
      {vehicle.type === 'car' && <CompactCarMesh color={vehicle.color} />}
    </group>
  );
}

export default function CityDetails({ activeChapter = 1, storyMode = 'actual', reducedMotion = false }) {
  const storyProgress = Math.min(4, Math.max(0, activeChapter - 1));
  const chapterActivity = [1, 0.84, 0.68, 0.48, 0.08];
  const activity = storyMode === 'actual' ? chapterActivity[storyProgress] : 1;

  return (
    <group>
      {TREES.map((tree, idx) => (
        <MiniatureTree
          key={`tree-${idx}`}
          position={tree.position}
          scale={tree.scale}
          variant={tree.variant}
          phase={tree.phase}
          reducedMotion={reducedMotion}
        />
      ))}

      {STREETLIGHTS.map((light, idx) => (
        <Streetlight key={`light-${idx}`} position={light.position} rotation={light.rotation} />
      ))}

      {VEHICLES.map((vehicle) => (
        <AnimatedVehicle key={vehicle.id} vehicle={vehicle} activity={activity} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}
