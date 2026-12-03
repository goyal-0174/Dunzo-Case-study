import { RoundedBox } from '@react-three/drei';
import { PALETTE } from '../../data/cityLayout';

const BLOCKS = [
  // Corner blocks (approx 2.72 x 2.72)
  { id: 'nw', x: -3.44, z: -3.44, w: 2.72, d: 2.72, park: { x: -2.68, z: -2.68, w: 0.95, d: 0.95 } },
  { id: 'ne', x: 3.44, z: -3.44, w: 2.72, d: 2.72, park: { x: 2.72, z: -2.68, w: 1.0, d: 0.95 } },
  { id: 'sw', x: -3.44, z: 3.44, w: 2.72, d: 2.72, park: { x: -2.68, z: 2.68, w: 0.95, d: 0.95 } },
  { id: 'se', x: 3.44, z: 3.44, w: 2.72, d: 2.72, park: { x: 3.42, z: 2.68, w: 2.35, d: 1.05 } },
  // Edge-middle blocks
  { id: 'nc', x: 0, z: -3.44, w: 2.45, d: 2.72, park: { x: -0.62, z: -2.55, w: 0.85, d: 0.72 } },
  { id: 'sc', x: 0, z: 3.44, w: 2.45, d: 2.72, park: null },
  { id: 'wc', x: -3.44, z: 0, w: 2.72, d: 2.45, park: { x: -2.65, z: -0.62, w: 0.85, d: 0.9 } },
  { id: 'ec', x: 3.44, z: 0, w: 2.72, d: 2.45, park: { x: 2.68, z: 0.62, w: 0.85, d: 0.9 } },
];

const DASH_POSITIONS = [-4.2, -3.55, -2.9, -2.35, -0.92, -0.31, 0.31, 0.92, 2.35, 2.9, 3.55, 4.2];
const CROSSWALK_OFFSETS = [-0.26, -0.13, 0, 0.13, 0.26];

function ParkBench({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Seat */}
      <mesh position={[0, 0.055, 0]} castShadow>
        <boxGeometry args={[0.24, 0.02, 0.08]} />
        <meshStandardMaterial color={PALETTE.woodTrim} roughness={0.7} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.09, -0.032]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.015]} />
        <meshStandardMaterial color={PALETTE.woodTrim} roughness={0.7} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.09, 0.028, 0]}>
        <boxGeometry args={[0.02, 0.055, 0.075]} />
        <meshStandardMaterial color={PALETTE.metalDark} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.09, 0.028, 0]}>
        <boxGeometry args={[0.02, 0.055, 0.075]} />
        <meshStandardMaterial color={PALETTE.metalDark} metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

export default function DioramaBase() {
  return (
    <group>
      {/* Architectural Display Plinth */}
      <RoundedBox args={[10.4, 0.44, 10.4]} radius={0.14} smoothness={4} position={[0, -0.34, 0]} receiveShadow>
        <meshStandardMaterial color={PALETTE.plinthDark} roughness={0.65} metalness={0.18} />
      </RoundedBox>

      {/* Subtle Warm Brass Plinth Rim */}
      <RoundedBox args={[10.05, 0.06, 10.05]} radius={0.03} smoothness={3} position={[0, -0.125, 0]} receiveShadow>
        <meshStandardMaterial color={PALETTE.plinthTrim} roughness={0.4} metalness={0.45} />
      </RoundedBox>

      {/* Asphalt Road Layer */}
      <mesh position={[0, -0.085, 0]} receiveShadow>
        <boxGeometry args={[9.65, 0.04, 9.65]} />
        <meshStandardMaterial color={PALETTE.asphalt} roughness={0.88} />
      </mesh>

      {/* Outer Raised Neighbourhood Blocks & Sidewalks */}
      {BLOCKS.map((block) => (
        <group key={block.id}>
          {/* Lower Curb Rim */}
          <mesh position={[block.x, -0.045, block.z]} receiveShadow>
            <boxGeometry args={[block.w, 0.06, block.d]} />
            <meshStandardMaterial color={PALETTE.pavementEdge} roughness={0.85} />
          </mesh>
          {/* Upper Sandstone Pavement (top surface sits at y = 0.0) */}
          <mesh position={[block.x, -0.02, block.z]} receiveShadow>
            <boxGeometry args={[block.w - 0.06, 0.04, block.d - 0.06]} />
            <meshStandardMaterial color={PALETTE.pavement} roughness={0.82} />
          </mesh>
          {/* Pocket Grass Lawn */}
          {block.park && (
            <mesh position={[block.park.x, 0.005, block.park.z]} receiveShadow>
              <boxGeometry args={[block.park.w, 0.015, block.park.d]} />
              <meshStandardMaterial color={PALETTE.grass} roughness={0.9} />
            </mesh>
          )}
        </group>
      ))}

      {/* Central Dunzo Plaza Block (top surface at y = 0.0) */}
      <group>
        <mesh position={[0, -0.045, 0]} receiveShadow>
          <boxGeometry args={[2.45, 0.06, 2.45]} />
          <meshStandardMaterial color={PALETTE.pavementEdge} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <boxGeometry args={[2.39, 0.04, 2.39]} />
          <meshStandardMaterial color={PALETTE.limestone} roughness={0.78} />
        </mesh>

        {/* Circular Green Courtyard Lawn */}
        <mesh position={[0, 0.008, 0]} receiveShadow>
          <cylinderGeometry args={[0.92, 0.95, 0.02, 48]} />
          <meshStandardMaterial color={PALETTE.grassLight} roughness={0.88} />
        </mesh>

        {/* Inner Stone Medallion */}
        <mesh position={[0, 0.018, 0]} receiveShadow>
          <cylinderGeometry args={[0.62, 0.64, 0.022, 48]} />
          <meshStandardMaterial color={PALETTE.warmWhite} roughness={0.65} />
        </mesh>

        {/* Dunzo Mint Signature Ring Inlay */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.031, 0]}>
          <ringGeometry args={[0.42, 0.49, 48]} />
          <meshStandardMaterial
            color={PALETTE.dunzoGlow}
            emissive={PALETTE.dunzoMint}
            emissiveIntensity={0.65}
            roughness={0.3}
          />
        </mesh>

        {/* Central Soft Glowing Pad */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <circleGeometry args={[0.28, 36]} />
          <meshStandardMaterial
            color={PALETTE.dunzoDeep}
            emissive={PALETTE.dunzoMint}
            emissiveIntensity={0.28}
            roughness={0.4}
          />
        </mesh>

        {/* 4 Courtyard Benches */}
        <ParkBench position={[0, 0, -0.74]} rotation={0} />
        <ParkBench position={[0, 0, 0.74]} rotation={Math.PI} />
        <ParkBench position={[-0.74, 0, 0]} rotation={Math.PI / 2} />
        <ParkBench position={[0.74, 0, 0]} rotation={-Math.PI / 2} />
      </group>

      {/* Road Dashed Center Lines along North-South & East-West Avenues */}
      {[-1.65, 1.65].map((roadCoord) => (
        <group key={`road-lines-${roadCoord}`}>
          {DASH_POSITIONS.map((pos) => (
            <group key={`dash-${roadCoord}-${pos}`}>
              {/* North-South Avenue Dashes */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[roadCoord, -0.063, pos]}>
                <planeGeometry args={[0.045, 0.34]} />
                <meshBasicMaterial color={PALETTE.cream} transparent opacity={0.78} />
              </mesh>
              {/* East-West Avenue Dashes */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[pos, -0.063, roadCoord]}>
                <planeGeometry args={[0.34, 0.045]} />
                <meshBasicMaterial color={PALETTE.cream} transparent opacity={0.78} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Zebra Crosswalks around Central Intersections */}
      {[-1.12, 1.12].map((edge) =>
        [-1.65, 1.65].map((avenue) => (
          <group key={`cw-${edge}-${avenue}`}>
            {CROSSWALK_OFFSETS.map((stripe) => (
              <group key={`stripe-${stripe}`}>
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[avenue + stripe, -0.062, edge]}>
                  <planeGeometry args={[0.06, 0.22]} />
                  <meshBasicMaterial color={PALETTE.warmWhite} transparent opacity={0.72} />
                </mesh>
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[edge, -0.062, avenue + stripe]}>
                  <planeGeometry args={[0.22, 0.06]} />
                  <meshBasicMaterial color={PALETTE.warmWhite} transparent opacity={0.72} />
                </mesh>
              </group>
            ))}
          </group>
        ))
      )}
    </group>
  );
}
