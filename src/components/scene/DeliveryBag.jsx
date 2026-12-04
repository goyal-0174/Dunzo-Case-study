import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import dunzoLogoUrl from '../../assets/dunzo-logo.png';
import { PALETTE } from '../../data/cityLayout';

const BAG_GREEN = '#277f56';
const PAPER_BASE = '#f4f1ea';
const PAPER_INNER = '#e6e0d3';
const CORD_COLOR = '#efeae0';

function drawGroceryPattern(ctx, width, startY, height) {
  ctx.save();
  ctx.fillStyle = BAG_GREEN;
  ctx.strokeStyle = BAG_GREEN;

  const drawBellPepper = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.roundRect(-28, -22, 24, 52, 12);
    ctx.roundRect(-12, -26, 24, 58, 12);
    ctx.roundRect(4, -22, 24, 52, 12);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(4, -38, 12, -40);
    ctx.stroke();
    ctx.restore();
  };

  const drawCarrot = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-16, -24);
    ctx.quadraticCurveTo(0, -30, 16, -24);
    ctx.lineTo(3, 38);
    ctx.quadraticCurveTo(0, 44, -3, 38);
    ctx.closePath();
    ctx.fill();
    // Leafy stem
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    [-8, 0, 8].forEach((dx) => {
      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.lineTo(dx, -44);
      ctx.stroke();
    });
    ctx.restore();
  };

  const drawTomato = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.arc(0, 4, 26, 0, Math.PI * 2);
    ctx.fill();
    // Stem star
    ctx.fillStyle = PAPER_BASE;
    ctx.beginPath();
    ctx.arc(0, -14, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = BAG_GREEN;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -20);
    ctx.lineTo(0, -28);
    ctx.lineTo(10, -20);
    ctx.stroke();
    ctx.restore();
  };

  const drawBottle = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.roundRect(-18, -10, 36, 52, 10);
    ctx.roundRect(-10, -34, 20, 28, 5);
    ctx.fill();
    ctx.fillStyle = PAPER_BASE;
    ctx.fillRect(-12, 8, 24, 14);
    ctx.restore();
  };

  const drawBread = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.roundRect(-28, -16, 56, 42, 12);
    ctx.arc(0, -16, 26, Math.PI, 0);
    ctx.fill();
    ctx.restore();
  };

  const drawBanana = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-28, -10);
    ctx.quadraticCurveTo(0, 28, 30, -6);
    ctx.quadraticCurveTo(2, 10, -28, -10);
    ctx.fill();
    ctx.restore();
  };

  const drawLeaf = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(20, 0, 0, 24);
    ctx.quadraticCurveTo(-20, 0, 0, -24);
    ctx.fill();
    ctx.restore();
  };

  const drawPeaPod = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.ellipse(0, 0, 38, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PAPER_BASE;
    [-18, -6, 6, 18].forEach((px) => {
      ctx.beginPath();
      ctx.arc(px, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  };

  const drawMushroom = (x, y, s, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.arc(0, -4, 22, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-8, -4, 16, 24, 6);
    ctx.fill();
    ctx.restore();
  };

  const y1 = startY + height * 0.2;
  const y2 = startY + height * 0.54;
  const y3 = startY + height * 0.84;

  // Row 1
  drawTomato(width * 0.1, y1, 1.05, -0.2);
  drawLeaf(width * 0.21, y1 - 8, 0.9, 0.7);
  drawCarrot(width * 0.32, y1 + 8, 1.05, 0.35);
  drawBellPepper(width * 0.47, y1 + 4, 1.15, -0.1);
  drawCarrot(width * 0.62, y1 + 6, 1.0, 0.45);
  drawTomato(width * 0.77, y1 - 4, 1.1, 0.2);
  drawLeaf(width * 0.9, y1 + 6, 1.0, -0.5);

  // Row 2
  drawBread(width * 0.14, y2 + 4, 1.05, -0.15);
  drawPeaPod(width * 0.27, y2 - 22, 0.95, 0.25);
  drawMushroom(width * 0.38, y2 - 6, 0.85, -0.2);
  drawBanana(width * 0.31, y2 + 26, 1.05, 0.15);
  drawTomato(width * 0.51, y2 + 22, 0.88, 0.1);
  drawLeaf(width * 0.61, y2 - 14, 0.85, 1.1);
  drawBread(width * 0.74, y2 + 6, 1.08, 0.3);
  drawPeaPod(width * 0.87, y2 - 22, 0.95, -0.25);

  // Row 3
  drawLeaf(width * 0.12, y3 + 6, 0.95, 0.4);
  drawBottle(width * 0.29, y3 - 2, 1.05, -0.6);
  drawBread(width * 0.54, y3 + 4, 1.15, -0.22);
  drawCarrot(width * 0.74, y3 + 4, 0.95, -0.35);
  drawMushroom(width * 0.88, y3 - 2, 0.95, 0.25);

  // Small accent dots/berries to unify the botanical pattern
  const dots = [
    [0.05, 0.38], [0.22, 0.38], [0.41, 0.38], [0.58, 0.36],
    [0.68, 0.34], [0.85, 0.39], [0.95, 0.56], [0.43, 0.72],
    [0.65, 0.72], [0.19, 0.75], [0.83, 0.72],
  ];
  dots.forEach(([rx, ry]) => {
    ctx.beginPath();
    ctx.arc(width * rx, startY + height * ry, 7.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

function paintBagFrontTexture(canvas, logoImg) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Warm cream matte kraft paper background
  ctx.fillStyle = PAPER_BASE;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal paper fold & top shadow band
  const topGrad = ctx.createLinearGradient(0, 0, 0, 36);
  topGrad.addColorStop(0, 'rgba(60, 50, 35, 0.08)');
  topGrad.addColorStop(1, 'rgba(60, 50, 35, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, w, 36);

  // Draw the attached DUNZO logo image (tinted to match the bag's Dunzo green ink)
  if (logoImg) {
    const offscreen = document.createElement('canvas');
    offscreen.width = logoImg.width;
    offscreen.height = logoImg.height;
    const octx = offscreen.getContext('2d');
    octx.drawImage(logoImg, 0, 0);
    octx.globalCompositeOperation = 'source-in';
    octx.fillStyle = BAG_GREEN;
    octx.fillRect(0, 0, offscreen.width, offscreen.height);

    const logoW = w * 0.36;
    const logoH = logoW * (logoImg.height / logoImg.width);
    ctx.drawImage(offscreen, w * 0.255, h * 0.095, logoW, logoH);
  }

  // "Daily" bold rounded italic display lettering right beneath DUNZO
  ctx.save();
  ctx.fillStyle = BAG_GREEN;
  ctx.font = 'italic 800 128px "Space Grotesk", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Daily', w * 0.5, h * 0.298);

  // Subtitle "Groceries in 19 min"
  ctx.font = '600 26px "Space Grotesk", "Segoe UI", sans-serif';
  ctx.fillStyle = '#387e5c';
  ctx.fillText('Groceries in 19 min', w * 0.48, h * 0.402);
  ctx.restore();

  // Botanical / grocery print across the lower half
  drawGroceryPattern(ctx, w, h * 0.48, h * 0.5);
}

function paintGussetTexture(canvas, logoImg) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#ebe6da';
  ctx.fillRect(0, 0, w, h);

  // Vertical center gusset fold line
  ctx.fillStyle = 'rgba(70, 60, 45, 0.12)';
  ctx.fillRect(w / 2 - 3, 0, 6, h);

  // Stamp the exact lightning-D mark from the attached logo on the gusset
  if (logoImg) {
    const dCropWidth = Math.round(logoImg.width * 0.27);
    const offscreen = document.createElement('canvas');
    offscreen.width = dCropWidth;
    offscreen.height = logoImg.height;
    const octx = offscreen.getContext('2d');
    octx.drawImage(logoImg, 0, 0, dCropWidth, logoImg.height, 0, 0, dCropWidth, logoImg.height);
    octx.globalCompositeOperation = 'source-in';
    octx.fillStyle = BAG_GREEN;
    octx.fillRect(0, 0, offscreen.width, offscreen.height);

    const drawW = w * 0.42;
    const drawH = drawW * (offscreen.height / offscreen.width);
    ctx.drawImage(offscreen, (w - drawW) / 2, h * 0.24, drawW, drawH);
  }
}

function createReceiptTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#faf9f5';
  ctx.fillRect(0, 0, 256, 320);

  ctx.fillStyle = '#4c5853';
  ctx.fillRect(28, 28, 120, 12);
  ctx.fillStyle = '#8b9490';
  [58, 82, 106, 130, 154, 186, 210].forEach((y, idx) => {
    const lineW = idx % 2 === 0 ? 184 : 140;
    ctx.fillRect(28, y, lineW, 8);
  });
  return canvas;
}

export default function DeliveryBag({ reducedMotion = false }) {
  const bagRef = useRef();

  const { frontTexture, gussetTexture, receiptTexture, frontCordGeo, backCordGeo } = useMemo(() => {
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = 1024;
    frontCanvas.height = 860;
    paintBagFrontTexture(frontCanvas, null);

    const frontTex = new THREE.CanvasTexture(frontCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = 8;

    const gussetCanvas = document.createElement('canvas');
    gussetCanvas.width = 512;
    gussetCanvas.height = 860;
    paintGussetTexture(gussetCanvas, null);

    const gussetTex = new THREE.CanvasTexture(gussetCanvas);
    gussetTex.colorSpace = THREE.SRGBColorSpace;
    gussetTex.anisotropy = 8;

    const receiptTex = new THREE.CanvasTexture(createReceiptTexture());
    receiptTex.colorSpace = THREE.SRGBColorSpace;

    // Twisted paper cord loop handles (matching the overlapping white loops in the reference photo)
    const frontCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.5, 0.22),
      new THREE.Vector3(-0.24, 0.78, 0.25),
      new THREE.Vector3(-0.04, 0.96, 0.18),
      new THREE.Vector3(0.18, 0.82, 0.23),
      new THREE.Vector3(0.22, 0.5, 0.22),
    ]);
    const backCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.5, -0.2),
      new THREE.Vector3(-0.2, 0.84, -0.15),
      new THREE.Vector3(0.02, 0.98, -0.08),
      new THREE.Vector3(0.22, 0.79, -0.16),
      new THREE.Vector3(0.22, 0.5, -0.2),
    ]);

    return {
      frontTexture: frontTex,
      gussetTexture: gussetTex,
      receiptTexture: receiptTex,
      frontCordGeo: new THREE.TubeGeometry(frontCurve, 36, 0.016, 10, false),
      backCordGeo: new THREE.TubeGeometry(backCurve, 36, 0.016, 10, false),
    };
  }, []);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (!active) return;
      paintBagFrontTexture(frontTexture.image, img);
      frontTexture.needsUpdate = true;
      paintGussetTexture(gussetTexture.image, img);
      gussetTexture.needsUpdate = true;
    };
    img.src = dunzoLogoUrl;

    return () => {
      active = false;
    };
  }, [frontTexture, gussetTexture]);

  useFrame(({ clock }) => {
    if (bagRef.current && !reducedMotion) {
      bagRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.15;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.55}
      rotationIntensity={reducedMotion ? 0 : 0.08}
      floatIntensity={reducedMotion ? 0 : 0.22}
    >
      <group ref={bagRef} position={[0, 1.5, 0]}>
        {/* Front Printed Paper Face */}
        <mesh position={[0, 0, 0.265]} castShadow receiveShadow>
          <boxGeometry args={[1.42, 1.18, 0.022]} />
          <meshStandardMaterial map={frontTexture} roughness={0.82} metalness={0.02} />
        </mesh>

        {/* Back Printed Paper Face */}
        <mesh position={[0, 0, -0.265]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.42, 1.18, 0.022]} />
          <meshStandardMaterial map={frontTexture} roughness={0.82} metalness={0.02} />
        </mesh>

        {/* Folded Left Paper Gusset (V-crease) */}
        <group position={[-0.7, 0, 0]}>
          <mesh position={[0.025, 0, 0.135]} rotation={[0, -0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.02, 1.18, 0.275]} />
            <meshStandardMaterial map={gussetTexture} roughness={0.85} />
          </mesh>
          <mesh position={[0.025, 0, -0.135]} rotation={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.02, 1.18, 0.275]} />
            <meshStandardMaterial map={gussetTexture} roughness={0.85} />
          </mesh>
        </group>

        {/* Folded Right Paper Gusset (V-crease) */}
        <group position={[0.7, 0, 0]}>
          <mesh position={[-0.025, 0, 0.135]} rotation={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.02, 1.18, 0.275]} />
            <meshStandardMaterial map={gussetTexture} roughness={0.85} />
          </mesh>
          <mesh position={[-0.025, 0, -0.135]} rotation={[0, -0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.02, 1.18, 0.275]} />
            <meshStandardMaterial map={gussetTexture} roughness={0.85} />
          </mesh>
        </group>

        {/* Flat Folded Kraft Paper Bottom */}
        <mesh position={[0, -0.578, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.028, 0.53]} />
          <meshStandardMaterial color={PAPER_INNER} roughness={0.86} />
        </mesh>

        {/* Inner Shaded Bag Floor & Walls (visible from above) */}
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.34, 0.92, 0.46]} />
          <meshStandardMaterial color="#dfd8c9" roughness={0.9} side={THREE.BackSide} />
        </mesh>

        {/* Taller Inner White Paper Liner / Bag Edge (matching photo) */}
        <mesh position={[0.05, 0.45, -0.1]} castShadow>
          <boxGeometry args={[0.92, 0.42, 0.22]} />
          <meshStandardMaterial color="#f5f3ed" roughness={0.82} />
        </mesh>

        {/* Printed Thermal Order Receipt Peeking Out Top-Left */}
        <mesh position={[-0.43, 0.53, -0.02]} rotation={[0.04, 0.08, 0.06]} castShadow>
          <boxGeometry args={[0.3, 0.34, 0.012]} />
          <meshStandardMaterial map={receiptTexture} roughness={0.75} />
        </mesh>

        {/* Fresh Groceries Peeking Inside the Bag Opening */}
        <mesh position={[0.34, 0.46, 0.05]} rotation={[0, 0.2, -0.18]} castShadow>
          <boxGeometry args={[0.24, 0.26, 0.16]} />
          <meshStandardMaterial color={PALETTE.dunzoMint} roughness={0.5} />
        </mesh>
        <mesh position={[0.14, 0.48, 0.08]} castShadow>
          <sphereGeometry args={[0.11, 14, 12]} />
          <meshStandardMaterial color={PALETTE.foliageSage} roughness={0.78} />
        </mesh>

        {/* Twisted Paper Cord Loop Handles */}
        <mesh geometry={frontCordGeo} castShadow>
          <meshStandardMaterial color={CORD_COLOR} roughness={0.74} />
        </mesh>
        <mesh geometry={backCordGeo} castShadow>
          <meshStandardMaterial color={CORD_COLOR} roughness={0.74} />
        </mesh>

        {/* Subtle Mint Plaza Illumination Under the Floating Bag */}
        <pointLight position={[0, -0.88, 0]} color={PALETTE.dunzoGlow} intensity={2.6} distance={3.8} decay={2} />
      </group>
    </Float>
  );
}
