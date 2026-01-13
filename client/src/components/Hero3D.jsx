import React, { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Sparkles, Html, Environment } from '@react-three/drei';
import * as THREE from 'three';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true };
    }
    componentDidCatch(error, errorInfo) {
        console.error("3D Error:", error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return <div className="flex items-center justify-center h-full text-red-500 font-mono text-xs p-4 border border-red-500 rounded bg-red-900/20">3D Error. Check Console.</div>;
        }
        return this.props.children;
    }
}

const Loading = () => (
    <Html center>
        <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            <div className="text-[10px] font-black uppercase tracking-widest text-primary-500">Initializing Core...</div>
        </div>
    </Html>
);

const Geometries = ({ isHovered }) => {
    const groupRef = useRef();

    // Rotate the entire cluster slowly
    useFrame((state, delta) => {
        if (groupRef.current && !isHovered) {
            groupRef.current.rotation.y += delta * 0.1;
            groupRef.current.rotation.x += delta * 0.05;
        }
    });

    // Memoize materials to prevent recreation on every frame
    const materials = useMemo(() => {
        const glass = new THREE.MeshPhysicalMaterial({
            color: '#a855f7', // Purple tint for visibility
            metalness: 0.1,
            roughness: 0.2,
            transmission: 0.6, // Semi-transparent
            thickness: 1.5,
            ior: 2.33,
            chromaticAberration: 0.06,
            clearcoat: 1
        });

        const neonPurple = new THREE.MeshStandardMaterial({
            color: '#a855f7',
            emissive: '#a855f7',
            emissiveIntensity: 2,
            toneMapped: false,
            roughness: 0.2,
            metalness: 0.8
        });

        const neonCyan = new THREE.MeshStandardMaterial({
            color: '#06b6d4',
            emissive: '#06b6d4',
            emissiveIntensity: 2,
            toneMapped: false,
            roughness: 0.2,
            metalness: 0.8
        });

        return { glass, neonPurple, neonCyan };
    }, []);

    // Dynamic intensity updates
    useFrame(() => {
        const targetIntensity = isHovered ? 4 : 2;
        materials.neonPurple.emissiveIntensity = THREE.MathUtils.lerp(materials.neonPurple.emissiveIntensity, targetIntensity, 0.1);
        materials.neonCyan.emissiveIntensity = THREE.MathUtils.lerp(materials.neonCyan.emissiveIntensity, targetIntensity, 0.1);
    });

    return (
        <group ref={groupRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                {/* Main Glass Cube */}
                <mesh position={[0, 0, 0]} material={materials.glass}>
                    <boxGeometry args={[2.5, 2.5, 2.5]} />
                </mesh>

                {/* Internal Glowing Core (Cyan) */}
                <mesh position={[0, 0, 0]} material={materials.neonCyan}>
                    <icosahedronGeometry args={[0.8, 0]} />
                </mesh>

                {/* Orbiting Satellite (Purple) */}
                <group rotation={[1, 0, 1]}>
                    <mesh position={[2.2, 0, 0]} material={materials.neonPurple}>
                        <sphereGeometry args={[0.4, 32, 32]} />
                    </mesh>
                    <mesh position={[-2.2, 0, 0]} material={materials.neonPurple}>
                        <boxGeometry args={[0.5, 0.5, 0.5]} />
                    </mesh>
                </group>

                {/* Floating Ring (Torus) */}
                <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]} material={materials.glass}>
                    <torusGeometry args={[3, 0.15, 16, 100]} />
                </mesh>

                {/* Small scattered debris */}
                <mesh position={[1.5, 2, 1]} rotation={[1, 1, 0]} material={materials.neonCyan}>
                    <octahedronGeometry args={[0.3]} />
                </mesh>
                <mesh position={[-2, -1.5, 1]} rotation={[0.5, 2, 0]} material={materials.glass}>
                    <dodecahedronGeometry args={[0.5]} />
                </mesh>
            </Float>
        </group>
    );
};

const Hero3D = () => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className="w-full h-full min-h-[500px] cursor-grab active:cursor-grabbing relative"
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            <ErrorBoundary>
                <Canvas dpr={[1, 2]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}>
                    <Suspense fallback={<Loading />}>
                        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

                        {/* Lighting Setup */}
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
                        <pointLight position={[-10, -10, -10]} intensity={2} color="#a855f7" />
                        <pointLight position={[5, -5, 5]} intensity={3} color="#06b6d4" />

                        <Environment preset="city" />

                        {/* Interactive Controls */}
                        <OrbitControls
                            enableZoom={true}
                            enablePan={false}
                            autoRotate={true}
                            autoRotateSpeed={hovered ? 0 : 2}
                            minPolarAngle={Math.PI / 4}
                            maxPolarAngle={Math.PI / 1.5}
                        />

                        <Geometries isHovered={hovered} />
                        <Sparkles count={50} scale={6} size={4} speed={0.4} opacity={0.5} color="#ffffff" />
                    </Suspense>
                </Canvas>
            </ErrorBoundary>
        </div>
    );
};

export default Hero3D;
