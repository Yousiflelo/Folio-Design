import React, { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, TransformControls, Grid, Environment, ContactShadows } from '@react-three/drei';
import { useStore } from '../store';
import { ItemRenderer } from './models/ItemRenderer';
import * as THREE from 'three';

const SceneContent = () => {
  const items = useStore((state) => state.items);
  const selectedId = useStore((state) => state.selectedId);
  const selectItem = useStore((state) => state.selectItem);
  const updateItem = useStore((state) => state.updateItem);
  const roomSettings = useStore((state) => state.roomSettings);
  
  const transformRef = useRef<any>(null);

  // Handle click on empty space to deselect
  const handlePointerMissed = (e: MouseEvent) => {
    if (e.type === 'click') {
      selectItem(null);
    }
  };

  return (
    <>
      <color attach="background" args={[roomSettings.wallColor]} />
      
      <ambientLight intensity={roomSettings.ambientIntensity} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={0.5} 
        castShadow 
        shadow-mapSize={[2048, 2048]}
      />

      <Environment preset="city" />

      {/* Floor */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0, 0]} 
        receiveShadow
        onPointerMissed={handlePointerMissed}
      >
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color={roomSettings.floorColor} roughness={0.8} />
      </mesh>

      <Grid 
        infiniteGrid 
        fadeDistance={20} 
        sectionColor="#444" 
        cellColor="#222" 
        position={[0, 0.001, 0]} 
      />

      {/* Items */}
      {items.map((item) => {
        const isSelected = item.id === selectedId;
        
        return (
          <group key={item.id}>
            {isSelected && (
              <TransformControls
                ref={transformRef}
                object={transformRef.current?.object}
                mode="translate"
                onObjectChange={(e) => {
                  if (e?.target?.object) {
                    const obj = e.target.object;
                    updateItem(item.id, {
                      position: [obj.position.x, obj.position.y, obj.position.z],
                      rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
                    });
                  }
                }}
              />
            )}
            <group
              position={item.position}
              rotation={item.rotation}
              scale={item.scale}
              onClick={(e) => {
                e.stopPropagation();
                selectItem(item.id);
              }}
              ref={isSelected ? (ref) => {
                if (transformRef.current && ref) {
                  transformRef.current.attach(ref);
                }
              } : null}
            >
              <ItemRenderer item={item} />
            </group>
          </group>
        );
      })}

      <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={20} blur={2} far={4} />
      
      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2 - 0.05} />
    </>
  );
};

export const Scene = () => {
  return (
    <Canvas shadows camera={{ position: [4, 3, 5], fov: 50 }} gl={{ preserveDrawingBuffer: true }}>
      <SceneContent />
    </Canvas>
  );
};
