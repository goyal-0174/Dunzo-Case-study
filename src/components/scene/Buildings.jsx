import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { BUILDINGS, PALETTE } from '../../data/cityLayout';

// Deterministic pseudo-random generator so window lighting patterns stay consistent
function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const WARM_GLOWS = [
  PALETTE.windowGlowWarm,
  PALETTE.windowGlowAmber,
  PALETTE.windowGlowCream,
];

function WindowPane({ position, rotation = [0, 0, 0], width = 0.11, height = 0.14, trimColor, seed }) {
  const roll = seededRandom(seed);
  const isLit = roll > 0.24;
  const glowColor = WARM_GLOWS[Math.floor(seededRandom(seed + 7) * WARM_GLOWS.length)];
  const intensity = isLit ? 0.85 + seededRandom(seed + 19) * 0.65 : 0;

  return (
    <group position={position} rotation={rotation}>
      {/* Window Frame */}
      <mesh>
        <boxGeometry args={[width + 0.03, height + 0.03, 0.018]} />
        <meshStandardMaterial color={trimColor} roughness={0.65} />
      </mesh>
      {/* Window Sill */}
      <mesh position={[0, -(height + 0.03) / 2, 0.01]}>
        <boxGeometry args={[width + 0.045, 0.018, 0.03]} />
        <meshStandardMaterial color={trimColor} roughness={0.6} />
      </mesh>
      {/* Glowing / Dark Glass Pane */}
      <mesh position={[0, 0, 0.008]}>
        <boxGeometry args={[width, height, 0.012]} />
        <meshStandardMaterial
          color={isLit ? glowColor : PALETTE.windowDark}
          emissive={isLit ? glowColor : '#000000'}
          emissiveIntensity={intensity}
          roughness={isLit ? 0.3 : 0.25}
          metalness={isLit ? 0.05 : 0.35}
        />
      </mesh>
    </group>
  );
}

function FacadeWindows({
  width,
  height,
  depth,
  cols,
  rows,
  trimColor,
  seed,
  yOffset = 0,
  skipBottomRow = false,
}) {
  const panes = useMemo(() => {
    const items = [];
    const startRow = skipBottomRow ? 1 : 0;
    const usableH = height * 0.78;
    const rowStep = usableH / Math.max(rows, 1);
    const startY = yOffset - usableH / 2 + rowStep / 2;

    const faces = [
      { dir: 'front', axisLen: width, zPos: depth / 2 + 0.006, rotY: 0 },
      { dir: 'back', axisLen: width, zPos: depth / 2 + 0.006, rotY: Math.PI },
      { dir: 'right', axisLen: depth, zPos: width / 2 + 0.006, rotY: Math.PI / 2 },
      { dir: 'left', axisLen: depth, zPos: width / 2 + 0.006, rotY: -Math.PI / 2 },
    ];

    faces.forEach((face, fIdx) => {
      const faceCols = Math.max(1, Math.round((cols * face.axisLen) / Math.max(width, 0.5)));
      const usableW = face.axisLen * 0.72;
      const colStep = usableW / Math.max(faceCols, 1);
      const startX = -usableW / 2 + colStep / 2;

      for (let r = startRow; r < rows; r++) {
        for (let c = 0; c < faceCols; c++) {
          const localX = faceCols === 1 ? 0 : startX + c * colStep;
          const localY = startY + r * rowStep;
          const rad = face.rotY;
          const worldX = localX * Math.cos(rad) + face.zPos * Math.sin(rad);
          const worldZ = -localX * Math.sin(rad) + face.zPos * Math.cos(rad);
          items.push({
            key: `${face.dir}-${r}-${c}`,
            position: [worldX, localY, worldZ],
            rotation: [0, rad, 0],
            seed: seed + fIdx * 31 + r * 13 + c * 7,
          });
        }
      }
    });

    return items;
  }, [width, height, depth, cols, rows, seed, yOffset, skipBottomRow]);

  return (
    <group>
      {panes.map((pane) => (
        <WindowPane
          key={pane.key}
          position={pane.position}
          rotation={pane.rotation}
          trimColor={trimColor}
          seed={pane.seed}
          width={Math.min(0.11, (width / cols) * 0.42)}
          height={Math.min(0.14, (height / rows) * 0.44)}
        />
      ))}
    </group>
  );
}

function ShopfrontAwning({ width, depth, awningColor, trimColor }) {
  const awningW = width * 0.84;
  return (
    <group position={[0, 0.34, depth / 2 + 0.08]}>
      {/* Warm Lit Ground Shopfront Glass */}
      <mesh position={[0, -0.17, -0.072]}>
        <boxGeometry args={[width * 0.76, 0.25, 0.016]} />
        <meshStandardMaterial
          color={PALETTE.windowGlowWarm}
          emissive={PALETTE.windowGlowAmber}
          emissiveIntensity={1.05}
          roughness={0.25}
        />
      </mesh>
      {/* Shopfront Frame */}
      <mesh position={[0, -0.17, -0.078]}>
        <boxGeometry args={[width * 0.82, 0.29, 0.015]} />
        <meshStandardMaterial color={trimColor} roughness={0.65} />
      </mesh>
      {/* Sloped Striped Awning Canopy */}
      <mesh rotation={[0.42, 0, 0]} castShadow>
        <boxGeometry args={[awningW, 0.025, 0.2]} />
        <meshStandardMaterial color={awningColor} roughness={0.55} />
      </mesh>
      {[-0.25, 0, 0.25].map((ratio, idx) => (
        <mesh key={idx} position={[awningW * ratio, 0.008, 0]} rotation={[0.42, 0, 0]}>
          <boxGeometry args={[awningW * 0.14, 0.028, 0.202]} />
          <meshStandardMaterial color={PALETTE.warmWhite} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function GableRoof({ width, depth, height, color, trimColor }) {
  const gableGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const halfW = width / 2;
    shape.moveTo(-halfW, 0);
    shape.lineTo(0, height);
    shape.lineTo(halfW, 0);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: depth,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -depth / 2);
    return geo;
  }, [width, depth, height]);

  const slopeLen = Math.hypot(width / 2 + 0.06, height);
  const slopeAngle = Math.atan2(height, width / 2);

  return (
    <group>
      {/* Gable Wall Infill */}
      <mesh geometry={gableGeo} castShadow receiveShadow>
        <meshStandardMaterial color={trimColor} roughness={0.75} />
      </mesh>
      {/* Left Roof Slope */}
      <mesh
        position={[-(width / 4 + 0.015), height / 2 + 0.012, 0]}
        rotation={[0, 0, slopeAngle]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[slopeLen, 0.04, depth + 0.1]} />
        <meshStandardMaterial color={color} roughness={0.62} />
      </mesh>
      {/* Right Roof Slope */}
      <mesh
        position={[width / 4 + 0.015, height / 2 + 0.012, 0]}
        rotation={[0, 0, -slopeAngle]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[slopeLen, 0.04, depth + 0.1]} />
        <meshStandardMaterial color={color} roughness={0.62} />
      </mesh>
      {/* Ridge Cap */}
      <mesh position={[0, height + 0.025, 0]} castShadow>
        <boxGeometry args={[0.06, 0.035, depth + 0.11]} />
        <meshStandardMaterial color={trimColor} roughness={0.55} />
      </mesh>
      {/* Cute Miniature Chimney */}
      <mesh position={[width * 0.22, height * 0.72, -depth * 0.2]} castShadow>
        <boxGeometry args={[0.1, 0.22, 0.1]} />
        <meshStandardMaterial color={PALETTE.terracottaDeep} roughness={0.75} />
      </mesh>
    </group>
  );
}

function RooftopProps({ width, depth, trimColor, seed }) {
  const showTank = seededRandom(seed + 5) > 0.35;
  return (
    <group>
      {/* Water Tank / Mechanical Penthouse */}
      {showTank ? (
        <group position={[-width * 0.18, 0.09, -depth * 0.18]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.16, 16]} />
            <meshStandardMaterial color={PALETTE.limestone} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.095, 0.095, 0.025, 16]} />
            <meshStandardMaterial color={PALETTE.teal} roughness={0.45} />
          </mesh>
        </group>
      ) : (
        <mesh position={[-width * 0.16, 0.07, -depth * 0.14]} castShadow>
          <boxGeometry args={[width * 0.34, 0.14, depth * 0.32]} />
          <meshStandardMaterial color={trimColor} roughness={0.6} />
        </mesh>
      )}
      {/* Compact AC Unit */}
      <mesh position={[width * 0.2, 0.045, depth * 0.18]} castShadow>
        <boxGeometry args={[0.13, 0.08, 0.09]} />
        <meshStandardMaterial color={PALETTE.sandstone} roughness={0.5} />
      </mesh>
    </group>
  );
}

function SteppedBuilding({ b }) {
  const [w, h, d] = b.size;
  const podiumH = h * 0.56;
  const towerH = h * 0.44;
  const towerW = w * 0.76;
  const towerD = d * 0.76;

  return (
    <group>
      {/* Foundation Trim */}
      <mesh position={[0, 0.03, 0]} receiveShadow castShadow>
        <boxGeometry args={[w + 0.04, 0.06, d + 0.04]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.75} />
      </mesh>

      {/* Lower Podium */}
      <mesh position={[0, podiumH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, podiumH, d]} />
        <meshStandardMaterial color={b.color} roughness={0.62} />
      </mesh>

      {/* Mid Cornice Band */}
      <mesh position={[0, podiumH + 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.05, 0.045, d + 0.05]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.55} />
      </mesh>

      {/* Upper Setback Tower */}
      <mesh position={[0, podiumH + towerH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[towerW, towerH, towerD]} />
        <meshStandardMaterial color={b.secondaryColor} roughness={0.58} />
      </mesh>

      {/* Roof Parapet Cap */}
      <mesh position={[0, h + 0.025, 0]} castShadow>
        <boxGeometry args={[towerW + 0.04, 0.05, towerD + 0.04]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.55} />
      </mesh>
      <mesh position={[0, h + 0.052, 0]}>
        <boxGeometry args={[towerW - 0.06, 0.02, towerD - 0.06]} />
        <meshStandardMaterial color={b.roofColor} roughness={0.72} />
      </mesh>

      {/* Rooftop Details */}
      <group position={[0, h + 0.05, 0]}>
        <RooftopProps width={towerW} depth={towerD} trimColor={b.trimColor} seed={b.seed} />
      </group>

      {/* Windows for Podium + Upper Tower */}
      <FacadeWindows
        width={w}
        height={podiumH - 0.1}
        depth={d}
        cols={b.windowCols}
        rows={Math.max(2, Math.floor(b.windowRows * 0.55))}
        trimColor={b.trimColor}
        seed={b.seed}
        yOffset={podiumH / 2 + 0.03}
        skipBottomRow
      />
      <FacadeWindows
        width={towerW}
        height={towerH - 0.08}
        depth={towerD}
        cols={Math.max(2, b.windowCols - 1)}
        rows={Math.max(2, Math.ceil(b.windowRows * 0.45))}
        trimColor={b.trimColor}
        seed={b.seed + 50}
        yOffset={podiumH + towerH / 2}
      />

      <ShopfrontAwning width={w} depth={d} awningColor={b.awningColor} trimColor={b.trimColor} />
    </group>
  );
}

function GabledBuilding({ b }) {
  const [w, h, d] = b.size;
  const roofH = Math.min(0.42, w * 0.42);

  return (
    <group>
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <boxGeometry args={[w + 0.04, 0.05, d + 0.04]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={b.color} roughness={0.64} />
      </mesh>
      {/* Roofline Trim */}
      <mesh position={[0, h + 0.015, 0]} castShadow>
        <boxGeometry args={[w + 0.05, 0.03, d + 0.05]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.6} />
      </mesh>
      <group position={[0, h + 0.025, 0]}>
        <GableRoof width={w} depth={d} height={roofH} color={b.roofColor} trimColor={b.secondaryColor} />
      </group>

      <FacadeWindows
        width={w}
        height={h - 0.14}
        depth={d}
        cols={b.windowCols}
        rows={b.windowRows}
        trimColor={b.trimColor}
        seed={b.seed}
        yOffset={h / 2 + 0.06}
        skipBottomRow
      />
      <ShopfrontAwning width={w} depth={d} awningColor={b.awningColor} trimColor={b.trimColor} />
    </group>
  );
}

function CornerShopBuilding({ b }) {
  const [w, h, d] = b.size;

  return (
    <group>
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <boxGeometry args={[w + 0.04, 0.05, d + 0.04]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.75} />
      </mesh>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={b.color} roughness={0.62} />
      </mesh>
      {/* Projecting Front Balcony */}
      <group position={[0, h * 0.56, d / 2 + 0.07]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[w * 0.62, 0.035, 0.14]} />
          <meshStandardMaterial color={b.trimColor} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.055, 0.062]}>
          <boxGeometry args={[w * 0.62, 0.07, 0.016]} />
          <meshStandardMaterial color={PALETTE.metalDark} metalness={0.45} roughness={0.4} />
        </mesh>
        {/* Tiny Balcony Planter */}
        <mesh position={[-w * 0.16, 0.04, 0.015]} castShadow>
          <boxGeometry args={[0.16, 0.045, 0.06]} />
          <meshStandardMaterial color={PALETTE.foliageEmerald} roughness={0.85} />
        </mesh>
      </group>

      {/* Roof Parapet & Pergola */}
      <mesh position={[0, h + 0.025, 0]} castShadow>
        <boxGeometry args={[w + 0.04, 0.05, d + 0.04]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.58} />
      </mesh>
      <mesh position={[0, h + 0.052, 0]}>
        <boxGeometry args={[w - 0.06, 0.02, d - 0.06]} />
        <meshStandardMaterial color={b.roofColor} roughness={0.72} />
      </mesh>
      <group position={[0, h + 0.05, 0]}>
        <RooftopProps width={w} depth={d} trimColor={b.trimColor} seed={b.seed} />
      </group>

      <FacadeWindows
        width={w}
        height={h - 0.14}
        depth={d}
        cols={b.windowCols}
        rows={b.windowRows}
        trimColor={b.trimColor}
        seed={b.seed}
        yOffset={h / 2 + 0.06}
        skipBottomRow
      />
      <ShopfrontAwning width={w} depth={d} awningColor={b.awningColor} trimColor={b.trimColor} />
    </group>
  );
}

function RoundedBoutiqueBuilding({ b }) {
  const [w, h, d] = b.size;
  const bandHeights = [h * 0.34, h * 0.66];

  return (
    <group>
      <RoundedBox args={[w, h, d]} radius={0.14} smoothness={4} position={[0, h / 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={b.color} roughness={0.54} />
      </RoundedBox>

      {/* Architectural Horizontal String Courses */}
      {bandHeights.map((y, idx) => (
        <RoundedBox key={idx} args={[w + 0.04, 0.036, d + 0.04]} radius={0.015} smoothness={2} position={[0, y, 0]} castShadow>
          <meshStandardMaterial color={b.trimColor} roughness={0.55} />
        </RoundedBox>
      ))}

      {/* Rooftop Garden Terrace */}
      <RoundedBox args={[w + 0.04, 0.05, d + 0.04]} radius={0.02} smoothness={2} position={[0, h + 0.02, 0]} castShadow>
        <meshStandardMaterial color={b.trimColor} roughness={0.55} />
      </RoundedBox>
      <mesh position={[0, h + 0.05, 0]}>
        <boxGeometry args={[w * 0.72, 0.02, d * 0.72]} />
        <meshStandardMaterial color={PALETTE.grass} roughness={0.9} />
      </mesh>
      {/* Cute Rooftop Hedge & Warm Lantern */}
      <mesh position={[-w * 0.18, h + 0.095, -d * 0.18]} castShadow>
        <sphereGeometry args={[0.1, 14, 12]} />
        <meshStandardMaterial color={PALETTE.foliageSage} roughness={0.85} />
      </mesh>
      <mesh position={[w * 0.2, h + 0.09, d * 0.18]} castShadow>
        <sphereGeometry args={[0.085, 14, 12]} />
        <meshStandardMaterial color={PALETTE.foliageEmerald} roughness={0.85} />
      </mesh>

      <FacadeWindows
        width={w * 0.88}
        height={h - 0.16}
        depth={d * 0.99}
        cols={b.windowCols}
        rows={b.windowRows}
        trimColor={b.trimColor}
        seed={b.seed}
        yOffset={h / 2 + 0.05}
        skipBottomRow
      />
      <ShopfrontAwning width={w * 0.85} depth={d} awningColor={b.awningColor} trimColor={b.trimColor} />
    </group>
  );
}

function CourtyardBuilding({ b }) {
  const [w, h, d] = b.size;
  const mainW = w * 0.58;
  const wingH = h * 0.68;
  const wingW = w * 0.42;

  return (
    <group>
      {/* Taller Main Wing */}
      <mesh position={[-w * 0.2, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[mainW, h, d]} />
        <meshStandardMaterial color={b.color} roughness={0.62} />
      </mesh>
      <mesh position={[-w * 0.2, h + 0.02, 0]} castShadow>
        <boxGeometry args={[mainW + 0.04, 0.04, d + 0.04]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.55} />
      </mesh>

      {/* Stepped Side Terrace Wing */}
      <mesh position={[w * 0.29, wingH / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[wingW, wingH, d * 0.88]} />
        <meshStandardMaterial color={b.secondaryColor} roughness={0.62} />
      </mesh>
      <mesh position={[w * 0.29, wingH + 0.018, 0.04]} castShadow>
        <boxGeometry args={[wingW + 0.03, 0.035, d * 0.88 + 0.03]} />
        <meshStandardMaterial color={b.trimColor} roughness={0.55} />
      </mesh>

      {/* Wooden Pergola Over Side Terrace */}
      <group position={[w * 0.29, wingH + 0.035, 0.04]}>
        {[-0.14, 0.14].map((xOff, i) =>
          [-d * 0.3, d * 0.3].map((zOff, j) => (
            <mesh key={`post-${i}-${j}`} position={[xOff, 0.08, zOff]}>
              <boxGeometry args={[0.022, 0.16, 0.022]} />
              <meshStandardMaterial color={PALETTE.woodTrim} roughness={0.7} />
            </mesh>
          ))
        )}
        {[-0.22, -0.07, 0.07, 0.22].map((zBeam, i) => (
          <mesh key={`beam-${i}`} position={[0, 0.165, zBeam]} castShadow>
            <boxGeometry args={[wingW * 0.88, 0.02, 0.025]} />
            <meshStandardMaterial color={PALETTE.woodTrim} roughness={0.68} />
          </mesh>
        ))}
      </group>

      {/* Windows on Main Wing */}
      <group position={[-w * 0.2, 0, 0]}>
        <FacadeWindows
          width={mainW}
          height={h - 0.12}
          depth={d}
          cols={b.windowCols}
          rows={b.windowRows}
          trimColor={b.trimColor}
          seed={b.seed}
          yOffset={h / 2 + 0.04}
          skipBottomRow
        />
        <ShopfrontAwning width={mainW} depth={d} awningColor={b.awningColor} trimColor={b.trimColor} />
      </group>

      {/* Glowing Terrace Door/Window on Side Wing */}
      <WindowPane
        position={[w * 0.29, wingH * 0.55, (d * 0.88) / 2 + 0.046]}
        trimColor={b.trimColor}
        seed={b.seed + 91}
        width={0.14}
        height={0.16}
      />
    </group>
  );
}

function BuildingUnit({ building }) {
  return (
    <group position={building.position} rotation={[0, building.rotation, 0]}>
      {building.style === 'stepped' && <SteppedBuilding b={building} />}
      {building.style === 'gabled' && <GabledBuilding b={building} />}
      {building.style === 'cornerShop' && <CornerShopBuilding b={building} />}
      {building.style === 'rounded' && <RoundedBoutiqueBuilding b={building} />}
      {building.style === 'courtyard' && <CourtyardBuilding b={building} />}
    </group>
  );
}

export default function Buildings() {
  return (
    <group>
      {BUILDINGS.map((building) => (
        <BuildingUnit key={building.id} building={building} />
      ))}
    </group>
  );
}
