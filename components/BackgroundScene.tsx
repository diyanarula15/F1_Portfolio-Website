import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Grid, useScroll, Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../utils/scroll';

// --- Assets ---

const bodyColor = "#1a0b2e"; // Darker violet/black
const accentColor = "#ff00cc";
const cabinColor = "#00d4ff";
const metalColor = "#222";

const Wheel = React.forwardRef<THREE.Group, any>((props, ref) => (
  <group ref={ref} {...props}>
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.35, 0.35, 0.4, 24]} />
      <meshStandardMaterial color="#050505" roughness={0.4} />
    </mesh>
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.2, 0.2, 0.41, 16]} />
      <meshStandardMaterial color={metalColor} metalness={0.8} />
    </mesh>
    {/* Neon Rim */}
    <mesh rotation={[0, 0, Math.PI / 2]} position={[0.21, 0, 0]}>
       <ringGeometry args={[0.2, 0.25, 24]} />
       <meshBasicMaterial color={props.isRear ? accentColor : cabinColor} />
    </mesh>
    <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.21, 0, 0]}>
       <ringGeometry args={[0.2, 0.25, 24]} />
       <meshBasicMaterial color={props.isRear ? accentColor : cabinColor} />
    </mesh>
  </group>
));

// Shared mutable speed value (0 = parked, grows with scroll velocity)
type SpeedRef = React.MutableRefObject<number>;

const CyberCar = ({ speedRef }: { speedRef: SpeedRef }) => {
  const wheelRef1 = useRef<THREE.Group>(null);
  const wheelRef2 = useRef<THREE.Group>(null);
  const wheelRef3 = useRef<THREE.Group>(null);
  const wheelRef4 = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const exhaustRef = useRef<THREE.Mesh>(null);
  const exhaustLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const speed = speedRef.current;
    // Wheels idle slowly, then spin up hard with scroll velocity
    const spin = delta * (4 + Math.min(speed * 4000, 60));
    if (wheelRef1.current) wheelRef1.current.rotation.x -= spin;
    if (wheelRef2.current) wheelRef2.current.rotation.x -= spin;
    if (wheelRef3.current) wheelRef3.current.rotation.x -= spin;
    if (wheelRef4.current) wheelRef4.current.rotation.x -= spin;

    // Engine vibration: subtle at idle, rougher at speed
    if (bodyRef.current) {
      const t = state.clock.elapsedTime;
      const amp = Math.min(0.004 + speed * 1.2, 0.02);
      bodyRef.current.position.y = Math.sin(t * 38) * amp;
      bodyRef.current.rotation.z = Math.sin(t * 27) * amp * 0.5;
    }

    // Exhaust flame stretches and brightens under throttle
    const flare = 1 + Math.min(speed * 500, 5);
    if (exhaustRef.current) {
      exhaustRef.current.scale.set(1, flare, 1);
      exhaustRef.current.position.z = -1.8 - (flare - 1) * 0.1;
    }
    if (exhaustLightRef.current) {
      exhaustLightRef.current.intensity = 3 + Math.min(speed * 2000, 10);
    }
  });

  return (
    // Rotate 180 degrees so the model faces -Z (Three.js standard forward)
    // The original model has the nose at +Z, so we flip it around Y.
    <group rotation={[0, Math.PI, 0]} dispose={null} scale={0.6}>
      <group ref={bodyRef}>
       {/* --- Main Body --- */}
      {/* Central Chassis */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[1, 0.4, 3.5]} />
        <meshStandardMaterial color={bodyColor} metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Nose Cone */}
      <mesh position={[0, 0.2, 2.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.5, 1.5, 4]} />
        <meshStandardMaterial color={bodyColor} metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Cockpit / Halo */}
      <mesh position={[0, 0.65, -0.2]}>
        <capsuleGeometry args={[0.35, 1.2, 4, 8]} />
        <meshPhysicalMaterial
            color={cabinColor}
            emissive={cabinColor}
            emissiveIntensity={0.2}
            transmission={0.4}
            opacity={0.9}
            metalness={0.9}
            roughness={0.1}
        />
      </mesh>

      {/* Sidepods */}
      <mesh position={[0.8, 0.3, 0.5]}>
         <boxGeometry args={[0.6, 0.4, 2]} />
         <meshStandardMaterial color={bodyColor} />
      </mesh>
      <mesh position={[-0.8, 0.3, 0.5]}>
         <boxGeometry args={[0.6, 0.4, 2]} />
         <meshStandardMaterial color={bodyColor} />
      </mesh>
      {/* Radiator Intakes (Glow) */}
      <mesh position={[0.8, 0.3, 1.51]} rotation={[0, 0, 0]}>
         <planeGeometry args={[0.4, 0.2]} />
         <meshBasicMaterial color={accentColor} />
      </mesh>
      <mesh position={[-0.8, 0.3, 1.51]} rotation={[0, 0, 0]}>
         <planeGeometry args={[0.4, 0.2]} />
         <meshBasicMaterial color={accentColor} />
      </mesh>

      {/* --- Aerodynamics --- */}
      {/* Front Wing */}
      <group position={[0, 0.1, 3]}>
         <mesh>
            <boxGeometry args={[3, 0.05, 0.4]} />
            <meshStandardMaterial color={metalColor} metalness={0.8} />
         </mesh>
         {/* Wing Endplates */}
         <mesh position={[1.5, 0.2, 0]}>
            <boxGeometry args={[0.05, 0.4, 0.6]} />
            <meshStandardMaterial color={accentColor} />
         </mesh>
         <mesh position={[-1.5, 0.2, 0]}>
            <boxGeometry args={[0.05, 0.4, 0.6]} />
            <meshStandardMaterial color={accentColor} />
         </mesh>
      </group>

      {/* Rear Wing */}
      <group position={[0, 0.8, -1.8]}>
         <mesh>
            <boxGeometry args={[2.2, 0.05, 0.6]} />
            <meshStandardMaterial color={metalColor} metalness={0.8} />
         </mesh>
         <mesh position={[0, 0.3, 0]}>
             <boxGeometry args={[2.2, 0.05, 0.4]} />
             <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
         </mesh>
         {/* Supports */}
         <mesh position={[0.4, -0.4, 0]}>
            <boxGeometry args={[0.05, 0.8, 0.4]} />
            <meshStandardMaterial color="#111" />
         </mesh>
         <mesh position={[-0.4, -0.4, 0]}>
            <boxGeometry args={[0.05, 0.8, 0.4]} />
            <meshStandardMaterial color="#111" />
         </mesh>
         {/* Rear Endplates */}
         <mesh position={[1.15, 0, 0]}>
             <boxGeometry args={[0.05, 0.8, 0.8]} />
             <meshStandardMaterial color={bodyColor} />
         </mesh>
         <mesh position={[-1.15, 0, 0]}>
             <boxGeometry args={[0.05, 0.8, 0.8]} />
             <meshStandardMaterial color={bodyColor} />
         </mesh>
      </group>

      {/* Floor / Diffuser */}
      <mesh position={[0, 0.05, 0.5]}>
         <boxGeometry args={[2, 0.05, 4]} />
         <meshStandardMaterial color="#111" />
      </mesh>

      {/* Engine/Exhaust Glow */}
      <pointLight ref={exhaustLightRef} position={[0, 0.5, -2]} color={accentColor} intensity={3} distance={4} />
      <mesh ref={exhaustRef} position={[0, 0.4, -1.8]} rotation={[Math.PI/2, 0, 0]}>
         <cylinderGeometry args={[0.1, 0.1, 0.2]} />
         <meshBasicMaterial color={accentColor} toneMapped={false} />
      </mesh>
      </group>

      {/* Wheels (outside the vibrating body so they stay planted) */}
      <Wheel ref={wheelRef1} position={[1.1, 0.35, 1.8]} />
      <Wheel ref={wheelRef2} position={[-1.1, 0.35, 1.8]} />
      <Wheel ref={wheelRef3} position={[1.1, 0.35, -1.5]} isRear />
      <Wheel ref={wheelRef4} position={[-1.1, 0.35, -1.5]} isRear />

      {/* Neon light trails streaming off the rear wing endplates */}
      <Trail width={0.12} length={1.5} color={accentColor} attenuation={(w) => w * w}>
        <mesh position={[1.1, 0.8, -1.9]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color={accentColor} toneMapped={false} />
        </mesh>
      </Trail>
      <Trail width={0.12} length={1.5} color={cabinColor} attenuation={(w) => w * w}>
        <mesh position={[-1.1, 0.8, -1.9]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color={cabinColor} toneMapped={false} />
        </mesh>
      </Trail>
    </group>
  );
};

// --- Track Logic ---

export const BackgroundScene = () => {
  const scroll = useScroll();
  const { width, height } = useThree((state) => state.viewport);

  // Create a wider, more dynamic asymmetric path
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),          // Hero (Start)
      new THREE.Vector3(-4, -5, -4),       // About (Wide Left)
      new THREE.Vector3(3, -11, -8),       // Stats (Wide Right)
      new THREE.Vector3(-2, -16, -2),      // Projects (Mid Left)
      new THREE.Vector3(4, -22, -6),       // Trophies (Deep Right)
      new THREE.Vector3(-3, -27, -3),      // Pit Stop (Left)
      new THREE.Vector3(0, -32, 0),        // Contact (Center End)
    ], false, 'catmullrom', 0.5);
  }, []);

  const carRef = useRef<THREE.Group>(null);
  const trackRadius = 0.09;

  // Expose the ScrollControls container so the Navbar / hero button can scroll it
  useEffect(() => {
    scrollState.el = scroll.el;
    return () => { scrollState.el = null; };
  }, [scroll.el]);

  // Smoothed animation state (persists across frames, avoids per-frame jitter)
  const speedRef = useRef(0);
  const bankRef = useRef(0);
  const lookTargetRef = useRef<THREE.Vector3 | null>(null);
  const baseFovRef = useRef<number | null>(null);
  const fovRef = useRef(0);

  useFrame((state, delta) => {
    // Current scroll progress (0 to 1)
    const t = scroll.offset * 0.99; // Avoid exactly 1.0 to prevent lookAt errors

    // Smoothed scroll velocity — drives wheels, exhaust, FOV, camera distance
    speedRef.current = THREE.MathUtils.damp(speedRef.current, scroll.delta, 3, delta);
    const speed = speedRef.current;

    // 1. Calculate Car Position
    const point = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const lookAtPoint = curve.getPointAt(Math.min(t + 0.01, 1));

    if (carRef.current) {
      // Place car on the track
      // The track is a tube with radius `trackRadius`.
      // We want the bottom of the car wheels (Y=0 in local space) to touch the top of the tube.
      carRef.current.position.copy(point).add(new THREE.Vector3(0, trackRadius, 0));

      // Orient car to face forward along the track
      carRef.current.lookAt(lookAtPoint);

      // 2. Physics-based Banking (Roll)
      // We calculate the change in direction (curvature) to determine centrifugal force direction.
      const nextTangent = curve.getTangentAt(Math.min(t + 0.05, 1)).normalize();

      // The "Right" vector of the car in World Space (assuming Up is roughly Y)
      const up = new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

      // Curvature vector roughly points to the center of the turn
      const curvature = new THREE.Vector3().subVectors(nextTangent, tangent);

      // Project curvature onto the Right vector to see how hard we are turning Left or Right
      const turnSeverity = curvature.dot(right);

      // Bank INTO the turn
      const maxBankAngle = 0.8; // Radians
      const bankFactor = 12; // Sensitivity
      const targetBank = Math.max(-maxBankAngle, Math.min(maxBankAngle, -turnSeverity * bankFactor));

      // Critically-damped smoothing so the bank angle eases in and out
      // instead of snapping frame-to-frame (this was the main source of car jitter)
      bankRef.current = THREE.MathUtils.damp(bankRef.current, targetBank, 5, delta);

      // Apply Roll to the Local Z axis (after lookAt, so Z is our forward axis)
      carRef.current.rotateZ(bankRef.current);
    }

    // 3. Cinematic Camera Follow
    // Camera pulls back slightly at speed for a sense of acceleration
    const cameraOffsetDistance = 6 + Math.min(speed * 200, 1.5);
    const cameraHeight = 3.4;

    const idealCameraPos = point.clone()
      .sub(tangent.clone().multiplyScalar(cameraOffsetDistance))
      .add(new THREE.Vector3(0, cameraHeight, 0));

    // Frame-rate-independent damping (the old fixed lerp factor made
    // smoothness depend on the display's refresh rate)
    const posSmooth = 1 - Math.exp(-3.5 * delta);
    state.camera.position.lerp(idealCameraPos, posSmooth);

    // Camera Look Target — smoothed separately so the camera's gaze
    // glides instead of snapping while its position lags behind
    const lookAheadDist = 8;
    const cameraLookTarget = point.clone().add(tangent.clone().multiplyScalar(lookAheadDist));
    if (!lookTargetRef.current) lookTargetRef.current = cameraLookTarget.clone();
    lookTargetRef.current.lerp(cameraLookTarget, 1 - Math.exp(-5 * delta));

    state.camera.lookAt(lookTargetRef.current);

    // Roll the camera slightly with the car's bank for a cinematic lean
    state.camera.rotation.z += bankRef.current * 0.12;

    // 4. Speed-based FOV kick (widens under acceleration)
    const cam = state.camera as THREE.PerspectiveCamera;
    if (baseFovRef.current === null) {
      baseFovRef.current = cam.fov;
      fovRef.current = cam.fov;
    }
    const targetFov = baseFovRef.current + Math.min(speed * 1500, 14);
    fovRef.current = THREE.MathUtils.damp(fovRef.current, targetFov, 4, delta);
    if (Math.abs(cam.fov - fovRef.current) > 0.01) {
      cam.fov = fovRef.current;
      cam.updateProjectionMatrix();
    }
  });

  return (
    <>
      <color attach="background" args={['#0f0c29']} />

      {/* Dynamic Lights - Reduced Intensity to prevent washing out */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#ff00cc" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />

      <Environment preset="night" />
      <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

      {/* The Neon Track Line */}
      <mesh>
        <tubeGeometry args={[curve, 400, trackRadius, 8, false]} />
        <meshStandardMaterial
            color="#ff00cc"
            emissive="#ff00cc"
            emissiveIntensity={1}
            roughness={0.4}
            metalness={0.8}
            toneMapped={false}
        />
      </mesh>

      {/* Secondary Track Rails for Detail (Cyan) */}
      <mesh position={[0, -0.2, 0]}>
         <tubeGeometry args={[curve, 400, 0.03, 8, false]} />
         <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.8} />
      </mesh>

      {/* The Car Group */}
      <group ref={carRef}>
         <CyberCar speedRef={speedRef} />
         {/* Fill light so the car body reads against the dark background */}
         <pointLight position={[0, 2.5, 0]} intensity={2.5} distance={8} color="#c9b8ff" />
         {/* Headlights */}
         <spotLight position={[0, 0.5, 2.5]} angle={0.5} penumbra={0.5} intensity={5} color="#00d4ff" distance={20} target-position={[0, 0, 15]} />
      </group>

      {/* Volumetric Grids - REDUCED VISIBILITY FOR READABILITY */}
      <Grid
        position={[0, -5, 0]}
        args={[30, 30]}
        cellColor="#1a1a2e"
        sectionColor="#2d1b4e"
        fadeDistance={25}
        fadeStrength={1.5}
      />

      {/* Fog to hide the start/end and blend */}
      <fog attach="fog" args={['#0f0c29', 2, 40]} />
    </>
  );
};
