import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CITY_EXTENT = 120;
const STREET_SPACING = 22;
const ROAD_COORDS = Array.from({ length: 11 }, (_, index) => -110 + index * STREET_SPACING);
const GROUND_Y = -0.24;
const LOT_TOP = 0.055;
const BUILDING_COLORS = ['#858f90', '#9a9a93', '#6d797e', '#aaa79e', '#69777c', '#94958e'];
const TREE_COLORS = ['#526d5b', '#637966', '#4c6559'];
const SHOP_COLORS = ['#405f59', '#756451', '#5d696c', '#52675f'];
const ROAD_COLOR = '#343b3e';
const ROAD_MARK_COLOR = '#adb8b7';

function makeRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function addBox(target, position, scale, rotationY = 0) {
  target.push({ position, scale, rotationY });
}

function buildCityData() {
  const random = makeRandom(0x51a7be);
  const city = {
    roads: [],
    lots: [],
    parks: [],
    buildings: BUILDING_COLORS.map(() => []),
    roofBands: [],
    facadeBands: [],
    litWindows: [],
    darkWindows: [],
    tanks: [],
    rooftopUnits: [],
    shopAwnings: SHOP_COLORS.map(() => []),
    trunks: [],
    canopies: TREE_COLORS.map(() => []),
    lampPosts: [],
    lampHeads: [],
    roadDashes: [],
    crosswalks: [],
    flyoverDeck: [],
    flyoverBeams: [],
    flyoverPiers: [],
    flyoverRails: [],
    trainCars: [],
    trainWindows: [],
    traffic: { cars: [], autos: [], scooters: [] },
  };

  // Continuous ground and an orthogonal street grid, with wider central avenues.
  for (const road of ROAD_COORDS) {
    const arterial = road === 0;
    const width = arterial ? 10 : 6.4;
    addBox(city.roads, [0, -0.105, road], [CITY_EXTENT * 2, 0.12, width]);
    addBox(city.roads, [road, -0.105, 0], [width, 0.12, CITY_EXTENT * 2]);

    for (let along = -108; along <= 108; along += 10.5) {
      if (arterial) {
        for (const offset of [-1.25, 1.25]) {
          addBox(city.roadDashes, [along, -0.035, road + offset], [2.3, 0.018, 0.11]);
          addBox(city.roadDashes, [road + offset, -0.035, along], [0.11, 0.018, 2.3]);
        }
      } else {
        addBox(city.roadDashes, [along, -0.035, road], [1.65, 0.018, 0.085]);
        addBox(city.roadDashes, [road, -0.035, along], [0.085, 0.018, 1.65]);
      }
    }
  }

  // Ten-by-ten blocks. Building massing varies from low retail to slender offices.
  for (let row = 0; row < ROAD_COORDS.length - 1; row += 1) {
    for (let column = 0; column < ROAD_COORDS.length - 1; column += 1) {
      const centerX = (ROAD_COORDS[column] + ROAD_COORDS[column + 1]) / 2;
      const centerZ = (ROAD_COORDS[row] + ROAD_COORDS[row + 1]) / 2;
      const lotWidth = STREET_SPACING - 6.4;
      const isPark = random() < 0.16;
      addBox(city.lots, [centerX, -0.035, centerZ], [lotWidth, 0.18, lotWidth]);

      if (isPark) {
        const parkW = 5.2 + random() * 2.2;
        const parkD = 5.0 + random() * 2.4;
        addBox(city.parks, [centerX, LOT_TOP + 0.012, centerZ], [parkW, 0.035, parkD]);
        const treeCount = 3 + Math.floor(random() * 3);
        for (let tree = 0; tree < treeCount; tree += 1) {
          const tx = centerX + (random() - 0.5) * (parkW - 1.6);
          const tz = centerZ + (random() - 0.5) * (parkD - 1.6);
          addTree(city, tx, tz, random);
        }
      }

      const cols = random() < 0.52 ? 2 : 3;
      const rows = random() < 0.24 ? 1 : 2;
      const usable = lotWidth - 1.1;
      const cellW = usable / cols;
      const cellD = usable / rows;
      for (let rz = 0; rz < rows; rz += 1) {
        for (let cx = 0; cx < cols; cx += 1) {
          const x = centerX + (cx - (cols - 1) / 2) * cellW + (random() - 0.5) * 0.7;
          const z = centerZ + (rz - (rows - 1) / 2) * cellD + (random() - 0.5) * 0.7;
          if (isPark && Math.abs(x - centerX) < 3.5 && Math.abs(z - centerZ) < 3.4) continue;

          const kindRoll = random();
          const floors = kindRoll < 0.18
            ? 3 + Math.floor(random() * 3)
            : kindRoll < 0.88
              ? 6 + Math.floor(random() * 10)
              : 16 + Math.floor(random() * 10);
          const floorHeight = 1.08 + random() * 0.1;
          const height = floors * floorHeight;
          const width = Math.max(3.5, cellW - (0.65 + random() * 1.3));
          const depth = Math.max(3.5, cellD - (0.7 + random() * 1.25));
          const colorIndex = Math.floor(random() * BUILDING_COLORS.length);
          const ground = LOT_TOP;
          addBox(city.buildings[colorIndex], [x, ground + height / 2, z], [width, height, depth]);
          addBox(city.roofBands, [x, ground + height + 0.045, z], [width + 0.16, 0.09, depth + 0.16]);

          if (floors > 11 && random() > 0.35) {
            const upperHeight = height * (0.2 + random() * 0.12);
            const upperW = width * (0.72 + random() * 0.13);
            const upperD = depth * (0.72 + random() * 0.13);
            const upperBottom = ground + height - upperHeight;
            addBox(city.buildings[(colorIndex + 2) % BUILDING_COLORS.length],
              [x, upperBottom + upperHeight / 2, z], [upperW, upperHeight, upperD]);
          }

          const columns = Math.max(2, Math.min(6, Math.floor(width / 1.12)));
          const sideColumns = Math.max(2, Math.min(5, Math.floor(depth / 1.2)));
          const windowW = Math.min(0.7, (width / columns) * 0.48);
          const sideWindowW = Math.min(0.66, (depth / sideColumns) * 0.48);
          const windowH = 0.52;
          for (let floor = 0; floor < floors; floor += 1) {
            const windowY = ground + floor * floorHeight + floorHeight * 0.55;
            for (let c = 0; c < columns; c += 1) {
              const offsetX = (c - (columns - 1) / 2) * (width / columns);
              const window = random() > 0.53 ? city.litWindows : city.darkWindows;
              window.push({ position: [x + offsetX, windowY, z + depth / 2 + 0.025], scale: [windowW, windowH, 1], rotationY: 0 });
              window.push({ position: [x + offsetX, windowY, z - depth / 2 - 0.025], scale: [windowW, windowH, 1], rotationY: Math.PI });
            }
            if (depth > 4.2) {
              for (let c = 0; c < sideColumns; c += 1) {
                const offsetZ = (c - (sideColumns - 1) / 2) * (depth / sideColumns);
                const window = random() > 0.55 ? city.litWindows : city.darkWindows;
                window.push({ position: [x + width / 2 + 0.025, windowY, z + offsetZ], scale: [sideWindowW, windowH, 1], rotationY: Math.PI / 2 });
                window.push({ position: [x - width / 2 - 0.025, windowY, z + offsetZ], scale: [sideWindowW, windowH, 1], rotationY: -Math.PI / 2 });
              }
            }
          }

          for (let floor = 3; floor < floors; floor += 4) {
            const bandY = ground + floor * floorHeight;
            addBox(city.facadeBands, [x, bandY, z], [width + 0.12, 0.075, depth + 0.12]);
          }

          if (floors <= 9 && random() > 0.24) {
            const awningIndex = random() < 0.14 ? 0 : 1 + Math.floor(random() * (SHOP_COLORS.length - 1));
            addBox(city.shopAwnings[awningIndex], [x, ground + 1.72, z + depth / 2 + 0.075], [width * 0.82, 0.16, 0.42]);
          }

          if (random() > 0.32) {
            const tankScale = 0.62 + random() * 0.28;
            city.tanks.push({ position: [x + width * 0.22, ground + height + 0.73, z - depth * 0.18], scale: [tankScale, 1.32, tankScale] });
          }
          if (random() > 0.46) {
            addBox(city.rooftopUnits, [x - width * 0.22, ground + height + 0.22, z + depth * 0.2], [0.82, 0.34, 0.62]);
          }
        }
      }
    }
  }

  // Tree-lined arterial pavements, with restrained, compact street furniture.
  for (const road of ROAD_COORDS) {
    for (let along = -100; along <= 100; along += 27) {
      if (Math.abs(road) < 25 && Math.abs(along) < 22) continue;
      for (const side of [-1, 1]) {
        const offset = side * 4.15;
        if (random() > 0.23) addTree(city, along, road + offset, random);
        if (Math.abs(road) < 1 && random() > 0.62) addTree(city, road + offset, along, random);
      }
    }
  }

  // A handful of marked junctions rather than repeated decorative clutter.
  for (const x of [-44, 0, 44]) {
    for (const z of [-44, 0, 44]) {
      for (let stripe = -2; stripe <= 2; stripe += 1) {
        addBox(city.crosswalks, [x + stripe * 0.72, -0.031, z - 6.15], [0.42, 0.018, 2.1]);
        addBox(city.crosswalks, [x - 6.15, -0.031, z + stripe * 0.72], [2.1, 0.018, 0.42]);
      }
    }
  }

  // Streetlights are sparse; repeated along the larger roads for scale cues.
  for (const road of ROAD_COORDS) {
    if (Math.abs(road) > 75) continue;
    for (let along = -96; along <= 96; along += 32) {
      for (const side of [-1, 1]) {
        const x = along;
        const z = road + side * 4.8;
        city.lampPosts.push({ position: [x, 2.05, z], scale: [0.09, 4.1, 0.09] });
        addBox(city.lampHeads, [x + 0.48, 4.0, z], [0.95, 0.12, 0.16]);
      }
    }
  }

  // Elevated road / metro-like viaduct: deck, deep girders, piers, parapets, and a short train.
  addBox(city.flyoverDeck, [0, 5.05, 0], [220, 0.52, 8.4]);
  for (const side of [-1, 1]) {
    addBox(city.flyoverBeams, [0, 4.68, side * 3.25], [220, 0.48, 0.62]);
    addBox(city.flyoverRails, [0, 5.65, side * 4.0], [220, 0.72, 0.3]);
  }
  for (let x = -99; x <= 99; x += 18) {
    city.flyoverPiers.push({ position: [x, 2.35, 0], scale: [0.86, 4.7, 0.86] });
  }
  for (let car = 0; car < 3; car += 1) {
    const carX = -10 + car * 8.3;
    addBox(city.trainCars, [carX, 6.62, 0], [7.9, 1.65, 2.95]);
    for (let pane = 0; pane < 6; pane += 1) {
      const paneX = carX - 3.1 + pane * 1.24;
      addBox(city.trainWindows, [paneX, 6.78, 1.49], [0.82, 0.72, 0.045]);
      addBox(city.trainWindows, [paneX, 6.78, -1.49], [0.82, 0.72, 0.045]);
    }
  }

  // Light traffic stays on the surface grid and is animated without React state.
  for (let i = 0; i < 18; i += 1) {
    const axis = i % 2 === 0 ? 'x' : 'z';
    const road = ROAD_COORDS[(i * 3 + 2) % ROAD_COORDS.length];
    const lane = road + (i % 4 < 2 ? -1.35 : 1.35);
    city.traffic.cars.push({ axis, lane, offset: -108 + ((i * 31) % 216), direction: i % 3 === 0 ? -1 : 1, speed: 1.2 + (i % 4) * 0.22, size: [2.15, 0.72, 1.05] });
  }
  for (let i = 0; i < 14; i += 1) {
    const axis = i % 2 === 0 ? 'z' : 'x';
    const road = ROAD_COORDS[(i * 5 + 1) % ROAD_COORDS.length];
    city.traffic.autos.push({ axis, lane: road + (i % 2 ? 1.45 : -1.45), offset: -108 + ((i * 37) % 216), direction: i % 3 === 0 ? -1 : 1, speed: 1.35 + (i % 3) * 0.2, size: [1.45, 1.1, 0.92] });
  }
  for (let i = 0; i < 18; i += 1) {
    const axis = i % 2 === 0 ? 'x' : 'z';
    const road = ROAD_COORDS[(i * 7 + 3) % ROAD_COORDS.length];
    city.traffic.scooters.push({ axis, lane: road + (i % 2 ? -2.0 : 2.0), offset: -108 + ((i * 23) % 216), direction: i % 4 < 2 ? -1 : 1, speed: 1.8 + (i % 4) * 0.26, size: [0.92, 0.5, 0.36] });
  }

  return city;
}

function addTree(city, x, z, random) {
  const height = 2.2 + random() * 1.2;
  const crownSize = 0.85 + random() * 0.45;
  const colorIndex = Math.floor(random() * TREE_COLORS.length);
  city.trunks.push({ position: [x, LOT_TOP + height * 0.42, z], scale: [0.18, height * 0.84, 0.18] });
  city.canopies[colorIndex].push({ position: [x, LOT_TOP + height, z], scale: [crownSize, crownSize * 0.85, crownSize] });
}

function BoxInstances({ items, color, roughness = 0.8, metalness = 0, emissive, emissiveIntensity = 0, castShadow = false }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      dummy.position.set(...item.position);
      dummy.rotation.set(0, item.rotationY || 0, 0);
      dummy.scale.set(...item.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [dummy, items]);

  if (!items.length) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, items.length]} castShadow={castShadow} receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive || '#000000'}
        emissiveIntensity={emissiveIntensity}
      />
    </instancedMesh>
  );
}

function CylinderInstances({ items, color, roughness = 0.75, metalness = 0, castShadow = false }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      dummy.position.set(...item.position);
      dummy.scale.set(...item.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [dummy, items]);

  if (!items.length) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, items.length]} castShadow={castShadow}>
      <cylinderGeometry args={[0.5, 0.5, 1, 10]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </instancedMesh>
  );
}

function WindowInstances({ items, color, roughness = 0.8, metalness = 0, emissive, emissiveIntensity = 0 }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      dummy.position.set(...item.position);
      dummy.rotation.set(0, item.rotationY || 0, 0);
      dummy.scale.set(...item.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [dummy, items]);

  if (!items.length) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, items.length]}>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        side={THREE.DoubleSide}
        emissive={emissive || '#000000'}
        emissiveIntensity={emissiveIntensity}
      />
    </instancedMesh>
  );
}

function SphereInstances({ items, color }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      dummy.position.set(...item.position);
      dummy.scale.set(...item.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [dummy, items]);

  if (!items.length) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, items.length]} castShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color={color} roughness={0.94} />
    </instancedMesh>
  );
}

function MovingTraffic({ traffic, reducedMotion }) {
  const refs = useRef({ cars: null, autos: null, scooters: null });
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    updateTraffic(refs.current, traffic, 0, dummy);
  }, [traffic, dummy]);

  useFrame((state) => {
    if (reducedMotion) return;
    updateTraffic(refs.current, traffic, state.clock.elapsedTime, dummy);
  });

  return (
    <group>
      <instancedMesh ref={(node) => { refs.current.cars = node; }} args={[undefined, undefined, traffic.cars.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#657275" roughness={0.53} metalness={0.28} />
      </instancedMesh>
      <instancedMesh ref={(node) => { refs.current.autos = node; }} args={[undefined, undefined, traffic.autos.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#a89058" roughness={0.64} metalness={0.12} />
      </instancedMesh>
      <instancedMesh ref={(node) => { refs.current.scooters = node; }} args={[undefined, undefined, traffic.scooters.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#425b58" roughness={0.58} metalness={0.18} />
      </instancedMesh>
    </group>
  );
}

function updateTraffic(refs, traffic, time, dummy) {
  for (const kind of ['cars', 'autos', 'scooters']) {
    const mesh = refs[kind];
    if (!mesh) continue;
    const vehicles = traffic[kind];
    for (let index = 0; index < vehicles.length; index += 1) {
      const vehicle = vehicles[index];
      const travel = ((vehicle.offset + vehicle.direction * vehicle.speed * time + CITY_EXTENT) % (CITY_EXTENT * 2) + CITY_EXTENT * 2) % (CITY_EXTENT * 2) - CITY_EXTENT;
      const x = vehicle.axis === 'x' ? travel : vehicle.lane;
      const z = vehicle.axis === 'z' ? travel : vehicle.lane;
      dummy.position.set(x, vehicle.size[1] * 0.55, z);
      dummy.rotation.set(0, vehicle.axis === 'z' ? (vehicle.direction > 0 ? -Math.PI / 2 : Math.PI / 2) : (vehicle.direction < 0 ? Math.PI : 0), 0);
      dummy.scale.set(...vehicle.size);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
}

export default function BengaluruCity({ reducedMotion = false }) {
  const city = useMemo(() => buildCityData(), []);

  return (
    <group>
      {/* A continuous, level city surface: no island, plinth, or display edge. */}
      <mesh position={[0, GROUND_Y, 0]} receiveShadow>
        <boxGeometry args={[680, 0.28, 680]} />
        <meshStandardMaterial color="#555b58" roughness={0.98} />
      </mesh>

      <BoxInstances items={city.roads} color={ROAD_COLOR} roughness={0.96} />
      <BoxInstances items={city.lots} color="#606b68" roughness={0.94} />
      <BoxInstances items={city.parks} color="#536d57" roughness={0.98} />
      <BoxInstances items={city.roadDashes} color={ROAD_MARK_COLOR} roughness={0.88} />
      <BoxInstances items={city.crosswalks} color="#b4bdb9" roughness={0.88} />

      {city.buildings.map((items, index) => (
        <BoxInstances key={`building-${index}`} items={items} color={BUILDING_COLORS[index]} roughness={0.79} castShadow />
      ))}
      <BoxInstances items={city.facadeBands} color="#697476" roughness={0.7} castShadow />
      <BoxInstances items={city.roofBands} color="#626c6e" roughness={0.73} castShadow />
      <WindowInstances items={city.darkWindows} color="#26363b" />
      <WindowInstances items={city.litWindows} color="#a48d70" emissive="#b3845b" emissiveIntensity={0.17} />
      {city.shopAwnings.map((items, index) => (
        <BoxInstances key={`awning-${index}`} items={items} color={SHOP_COLORS[index]} roughness={0.65} castShadow />
      ))}
      <CylinderInstances items={city.tanks} color="#8d918b" roughness={0.62} castShadow />
      <BoxInstances items={city.rooftopUnits} color="#858a86" roughness={0.72} metalness={0.1} castShadow />

      <CylinderInstances items={city.trunks} color="#594f42" roughness={0.98} castShadow />
      {city.canopies.map((items, index) => (
        <SphereInstances key={`canopy-${index}`} items={items} color={TREE_COLORS[index]} />
      ))}
      <CylinderInstances items={city.lampPosts} color="#4a5050" roughness={0.52} metalness={0.38} />
      <BoxInstances items={city.lampHeads} color="#b9a27b" roughness={0.42} metalness={0.18} emissive="#d5ad70" emissiveIntensity={0.22} />

      <BoxInstances items={city.flyoverDeck} color="#777d7e" roughness={0.8} castShadow />
      <BoxInstances items={city.flyoverBeams} color="#626a6c" roughness={0.83} castShadow />
      <CylinderInstances items={city.flyoverPiers} color="#777b79" roughness={0.81} castShadow />
      <BoxInstances items={city.flyoverRails} color="#8e9290" roughness={0.74} castShadow />
      <BoxInstances items={city.trainCars} color="#4a5558" roughness={0.4} metalness={0.28} castShadow />
      <BoxInstances items={city.trainWindows} color="#91a7a8" roughness={0.27} metalness={0.3} emissive="#42585c" emissiveIntensity={0.18} />

      <MovingTraffic traffic={city.traffic} reducedMotion={reducedMotion} />
    </group>
  );
}
