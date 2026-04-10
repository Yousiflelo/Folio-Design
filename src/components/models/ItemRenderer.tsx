import React, { useRef } from 'react';
import { SceneItem } from '../store';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';

interface ItemRendererProps {
  item: SceneItem;
}

export const ItemRenderer: React.FC<ItemRendererProps> = ({ item }) => {
  const groupRef = useRef<THREE.Group>(null);
  const variant = item.variant || 0;

  switch (item.type) {
    case 'table':
      if (variant === 1) {
        // Executive Desk
        return (
          <group ref={groupRef}>
            <RoundedBox args={[2.2, 0.08, 1.1]} radius={0.02} smoothness={4} position={[0, 0.75, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.4} metalness={0.1} />
            </RoundedBox>
            <RoundedBox args={[0.1, 0.75, 0.9]} radius={0.02} smoothness={4} position={[-0.9, 0.375, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.4} />
            </RoundedBox>
            <RoundedBox args={[0.1, 0.75, 0.9]} radius={0.02} smoothness={4} position={[0.9, 0.375, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.4} />
            </RoundedBox>
            <RoundedBox args={[1.7, 0.6, 0.05]} radius={0.01} smoothness={4} position={[0, 0.45, -0.2]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.4} />
            </RoundedBox>
          </group>
        );
      } else if (variant === 2) {
        // Round Table
        return (
          <group ref={groupRef}>
            <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.7, 0.7, 0.05, 64]} />
              <meshStandardMaterial color={item.color} roughness={0.3} metalness={0.2} />
            </mesh>
            <mesh position={[0, 0.375, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.75, 32]} />
              <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.4, 0.4, 0.05, 64]} />
              <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );
      }
      // Default Modern Desk
      return (
        <group ref={groupRef}>
          <RoundedBox args={[2, 0.04, 1]} radius={0.01} smoothness={4} position={[0, 0.75, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.5} />
          </RoundedBox>
          {[-0.9, 0.9].map((x) =>
            [-0.4, 0.4].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, 0.375, z]} castShadow receiveShadow>
                <cylinderGeometry args={[0.025, 0.025, 0.75, 32]} />
                <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
              </mesh>
            ))
          )}
        </group>
      );

    case 'monitor':
      const isUltrawide = variant === 1;
      const isVertical = variant === 2;
      const screenWidth = isUltrawide ? 1.4 : (isVertical ? 0.45 : 0.8);
      const screenHeight = isVertical ? 0.8 : 0.45;
      const screenY = isVertical ? 0.55 : 0.4;
      
      return (
        <group ref={groupRef}>
          {/* Base */}
          <RoundedBox args={[0.3, 0.02, 0.2]} radius={0.01} smoothness={4} position={[0, 0.01, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.3} metalness={0.8} />
          </RoundedBox>
          {/* Stand */}
          <mesh position={[0, screenY / 2, -0.05]} castShadow receiveShadow>
            <cylinderGeometry args={[0.02, 0.02, screenY, 32]} />
            <meshStandardMaterial color={item.color} roughness={0.3} metalness={0.8} />
          </mesh>
          {/* Screen Back */}
          <RoundedBox args={[screenWidth, screenHeight, 0.03]} radius={0.01} smoothness={4} position={[0, screenY, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.8} />
          </RoundedBox>
          {/* Screen Face */}
          <mesh position={[0, screenY, 0.016]}>
            <planeGeometry args={[screenWidth - 0.02, screenHeight - 0.02]} />
            <meshStandardMaterial 
              color="#000" 
              emissive={item.emissiveColor || '#ffffff'} 
              emissiveIntensity={item.emissiveIntensity || 1} 
            />
          </mesh>
          {item.emissiveIntensity && item.emissiveIntensity > 0 && (
            <pointLight 
              position={[0, screenY, 0.5]} 
              color={item.emissiveColor} 
              intensity={item.emissiveIntensity * 0.5} 
              distance={2} 
            />
          )}
        </group>
      );

    case 'pc':
      if (variant === 1) {
        // Cube case
        return (
          <group ref={groupRef}>
            <RoundedBox args={[0.35, 0.4, 0.4]} radius={0.02} smoothness={4} position={[0, 0.2, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.4} metalness={0.6} />
            </RoundedBox>
            <mesh position={[0.176, 0.2, 0]}>
              <planeGeometry args={[0.38, 0.38]} rotation={[0, Math.PI / 2, 0]} />
              <meshPhysicalMaterial color="#ffffff" transparent opacity={0.2} roughness={0.0} metalness={1.0} clearcoat={1} />
            </mesh>
            {/* Internal Fans */}
            <mesh position={[0.15, 0.2, 0.15]} rotation={[0, Math.PI/2, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 0.02, 32]} />
              <meshStandardMaterial color="#000" emissive={item.emissiveColor} emissiveIntensity={item.emissiveIntensity} />
            </mesh>
            {item.emissiveIntensity && item.emissiveIntensity > 0 && (
              <pointLight position={[0, 0.2, 0]} color={item.emissiveColor} intensity={item.emissiveIntensity} distance={1.5} />
            )}
          </group>
        );
      } else if (variant === 2) {
        // Sleek Workstation
        return (
          <group ref={groupRef}>
            <RoundedBox args={[0.18, 0.6, 0.45]} radius={0.03} smoothness={4} position={[0, 0.3, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.2} metalness={0.8} />
            </RoundedBox>
            {/* Front panel detail */}
            <RoundedBox args={[0.16, 0.58, 0.02]} radius={0.01} smoothness={4} position={[0, 0.3, 0.226]} castShadow receiveShadow>
              <meshStandardMaterial color="#111" roughness={0.8} metalness={0.2} />
            </RoundedBox>
            {item.emissiveIntensity && item.emissiveIntensity > 0 && (
              <pointLight position={[0, 0.3, 0.25]} color={item.emissiveColor} intensity={item.emissiveIntensity * 0.5} distance={1.0} />
            )}
          </group>
        );
      }
      // Default Gaming Tower
      return (
        <group ref={groupRef}>
          <RoundedBox args={[0.22, 0.5, 0.45]} radius={0.02} smoothness={4} position={[0, 0.25, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.5} metalness={0.5} />
          </RoundedBox>
          {/* Glass Panel */}
          <mesh position={[0.111, 0.25, 0]}>
            <planeGeometry args={[0.48, 0.43]} rotation={[0, Math.PI / 2, 0]} />
            <meshPhysicalMaterial color="#ffffff" transparent opacity={0.15} roughness={0.0} metalness={1.0} clearcoat={1} />
          </mesh>
          {/* Front Fans */}
          {[-0.12, 0.05, 0.22].map((y, i) => (
            <mesh key={i} position={[0, 0.25 + y, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.02, 32]} />
              <meshStandardMaterial color="#111" emissive={item.emissiveColor} emissiveIntensity={item.emissiveIntensity} />
            </mesh>
          ))}
          {item.emissiveIntensity && item.emissiveIntensity > 0 && (
            <pointLight position={[0, 0.25, 0]} color={item.emissiveColor} intensity={item.emissiveIntensity} distance={1.5} />
          )}
        </group>
      );

    case 'chair':
      const renderBase = () => (
        <group>
          <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.4, 32]} />
            <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
          </mesh>
          {[0, 1, 2, 3, 4].map(i => (
            <group key={i} rotation={[0, (i * Math.PI * 2) / 5, 0]}>
              <RoundedBox args={[0.04, 0.02, 0.3]} radius={0.01} smoothness={4} position={[0, 0.05, 0.15]} castShadow receiveShadow>
                <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
              </RoundedBox>
              <mesh position={[0, 0.025, 0.28]} castShadow receiveShadow>
                <sphereGeometry args={[0.025, 32, 32]} />
                <meshStandardMaterial color="#050505" roughness={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      );

      if (variant === 1) {
        // Premium Office Chair
        return (
          <group ref={groupRef}>
            <RoundedBox args={[0.5, 0.08, 0.45]} radius={0.04} smoothness={4} position={[0, 0.45, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.8} />
            </RoundedBox>
            <RoundedBox args={[0.45, 0.6, 0.05]} radius={0.02} smoothness={4} position={[0, 0.8, -0.2]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.9} />
            </RoundedBox>
            {/* Armrests */}
            <RoundedBox args={[0.05, 0.2, 0.25]} radius={0.02} smoothness={4} position={[-0.25, 0.6, 0]} castShadow receiveShadow>
              <meshStandardMaterial color="#222" roughness={0.9} />
            </RoundedBox>
            <RoundedBox args={[0.05, 0.2, 0.25]} radius={0.02} smoothness={4} position={[0.25, 0.6, 0]} castShadow receiveShadow>
              <meshStandardMaterial color="#222" roughness={0.9} />
            </RoundedBox>
            {renderBase()}
          </group>
        );
      } else if (variant === 2) {
        // Stool
        return (
          <group ref={groupRef}>
            <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.08, 64]} />
              <meshStandardMaterial color={item.color} roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.275, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.03, 0.03, 0.55, 32]} />
              <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
              <torusGeometry args={[0.15, 0.015, 16, 64]} />
              <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.25, 0.25, 0.04, 64]} />
              <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );
      }
      // Default Gaming Chair
      return (
        <group ref={groupRef}>
          {/* Seat */}
          <RoundedBox args={[0.5, 0.12, 0.5]} radius={0.05} smoothness={4} position={[0, 0.45, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.7} />
          </RoundedBox>
          {/* Backrest with wings */}
          <RoundedBox args={[0.45, 0.75, 0.1]} radius={0.05} smoothness={4} position={[0, 0.85, -0.2]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.7} />
          </RoundedBox>
          <RoundedBox args={[0.1, 0.5, 0.15]} radius={0.04} smoothness={4} position={[-0.2, 0.85, -0.15]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.7} />
          </RoundedBox>
          <RoundedBox args={[0.1, 0.5, 0.15]} radius={0.04} smoothness={4} position={[0.2, 0.85, -0.15]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.7} />
          </RoundedBox>
          {renderBase()}
        </group>
      );

    case 'plant':
      if (variant === 1) {
        // Snake Plant
        return (
          <group ref={groupRef}>
            <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.12, 0.1, 0.3, 32]} />
              <meshStandardMaterial color={item.color} roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.3, 0]} receiveShadow>
              <cylinderGeometry args={[0.11, 0.11, 0.02, 32]} />
              <meshStandardMaterial color="#1a0f00" roughness={1} />
            </mesh>
            {[0, 1, 2, 3].map(i => (
              <mesh key={i} position={[Math.sin(i)*0.05, 0.5, Math.cos(i)*0.05]} rotation={[Math.sin(i)*0.1, i, Math.cos(i)*0.1]} castShadow receiveShadow>
                <cylinderGeometry args={[0.01, 0.03, 0.5, 16]} />
                <meshStandardMaterial color="#2d5a27" roughness={0.6} />
              </mesh>
            ))}
          </group>
        );
      } else if (variant === 2) {
        // Small succulent
        return (
          <group ref={groupRef}>
            <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.1, 0.08, 0.1, 32]} />
              <meshStandardMaterial color={item.color} roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.1, 0]} receiveShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.02, 32]} />
              <meshStandardMaterial color="#1a0f00" roughness={1} />
            </mesh>
            <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
              <sphereGeometry args={[0.08, 32, 32]} />
              <meshStandardMaterial color="#3a7a33" roughness={0.7} />
            </mesh>
          </group>
        );
      }
      // Default Ficus
      return (
        <group ref={groupRef}>
          <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.14, 0.3, 32]} />
            <meshStandardMaterial color={item.color} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.3, 0]} receiveShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.02, 32]} />
            <meshStandardMaterial color="#1a0f00" roughness={1} />
          </mesh>
          <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshStandardMaterial color="#2d5a27" roughness={0.8} />
          </mesh>
          <mesh position={[0.15, 0.6, 0.15]} castShadow receiveShadow>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial color="#3a7a33" roughness={0.8} />
          </mesh>
          <mesh position={[-0.15, 0.55, -0.1]} castShadow receiveShadow>
            <sphereGeometry args={[0.22, 32, 32]} />
            <meshStandardMaterial color="#254a20" roughness={0.8} />
          </mesh>
        </group>
      );

    case 'shelf':
      if (variant === 1) {
        // Bookshelf
        return (
          <group ref={groupRef}>
            <RoundedBox args={[0.8, 1.8, 0.3]} radius={0.01} smoothness={4} position={[0, 0.9, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0.9, 0.14]} castShadow receiveShadow>
              <boxGeometry args={[0.76, 1.76, 0.02]} />
              <meshStandardMaterial color="#111" roughness={0.9} />
            </mesh>
            {[0.3, 0.7, 1.1, 1.5].map(y => (
              <RoundedBox key={y} args={[0.76, 0.02, 0.28]} radius={0.005} smoothness={4} position={[0, y, 0]} castShadow receiveShadow>
                <meshStandardMaterial color={item.color} roughness={0.6} />
              </RoundedBox>
            ))}
          </group>
        );
      } else if (variant === 2) {
        // Cube shelf
        return (
          <group ref={groupRef}>
            <RoundedBox args={[0.8, 0.8, 0.3]} radius={0.01} smoothness={4} position={[0, 0.4, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0.4, 0.14]} castShadow receiveShadow>
              <boxGeometry args={[0.76, 0.76, 0.02]} />
              <meshStandardMaterial color="#111" roughness={0.9} />
            </mesh>
            <RoundedBox args={[0.76, 0.02, 0.28]} radius={0.005} smoothness={4} position={[0, 0.4, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.6} />
            </RoundedBox>
            <RoundedBox args={[0.02, 0.76, 0.28]} radius={0.005} smoothness={4} position={[0, 0.4, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.6} />
            </RoundedBox>
          </group>
        );
      }
      // Default floating shelf
      return (
        <group ref={groupRef}>
          <RoundedBox args={[1.5, 0.04, 0.3]} radius={0.01} smoothness={4} position={[0, 0.02, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.6} />
          </RoundedBox>
          <mesh position={[-0.6, -0.1, -0.1]} castShadow receiveShadow>
            <cylinderGeometry args={[0.01, 0.01, 0.2, 16]} />
            <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0.6, -0.1, -0.1]} castShadow receiveShadow>
            <cylinderGeometry args={[0.01, 0.01, 0.2, 16]} />
            <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      );

    case 'rug':
      if (variant === 1) {
        // Circular
        return (
          <group ref={groupRef}>
            <mesh position={[0, 0.005, 0]} receiveShadow rotation={[-Math.PI/2, 0, 0]}>
              <circleGeometry args={[1.2, 64]} />
              <meshStandardMaterial color={item.color} roughness={0.9} />
            </mesh>
          </group>
        );
      } else if (variant === 2) {
        // Large Square
        return (
          <group ref={groupRef}>
            <RoundedBox args={[2.5, 0.01, 2.5]} radius={0.05} smoothness={4} position={[0, 0.005, 0]} receiveShadow>
              <meshStandardMaterial color={item.color} roughness={0.9} />
            </RoundedBox>
          </group>
        );
      }
      // Default rectangular
      return (
        <group ref={groupRef}>
          <RoundedBox args={[2.5, 0.01, 1.5]} radius={0.05} smoothness={4} position={[0, 0.005, 0]} receiveShadow>
            <meshStandardMaterial color={item.color} roughness={0.9} />
          </RoundedBox>
        </group>
      );

    default:
      return (
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={item.color} />
        </mesh>
      );
  }
};
