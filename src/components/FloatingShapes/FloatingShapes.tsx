import styled, { keyframes } from 'styled-components';

const float1 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -14px) scale(1.05); }
  66% { transform: translate(-16px, 18px) scale(0.95); }
`;

const float2 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-18px, 12px) scale(0.96); }
  66% { transform: translate(14px, -20px) scale(1.04); }
`;

const float3 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(16px, 16px) scale(1.03); }
  66% { transform: translate(-12px, -14px) scale(0.97); }
`;

const FloatingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  opacity: 0.55;
  contain: strict;
`;

interface ShapeProps {
  $color: string;
  $size: number;
  $x: string;
  $y: string;
  $animIndex: number;
  $duration: number;
}

const FloatingShape = styled.div<ShapeProps>`
  position: absolute;
  width: ${p => p.$size}px;
  height: ${p => p.$size}px;
  left: ${p => p.$x};
  top: ${p => p.$y};
  border-radius: 50%;
  background: ${p => p.$color};
  filter: blur(72px);
  opacity: 0.3;
  will-change: transform;
  animation: ${p => [float1, float2, float3][p.$animIndex % 3]} ${p => p.$duration}s ease-in-out infinite;
  backface-visibility: hidden;
  transform: translateZ(0);
`;

const shapes = [
  { x: '10%', y: '18%', size: 260, color: 'rgba(14, 116, 144, 0.22)', duration: 34, animIndex: 0 },
  { x: '84%', y: '12%', size: 220, color: 'rgba(14, 116, 144, 0.16)', duration: 40, animIndex: 1 },
  { x: '74%', y: '72%', size: 300, color: 'rgba(245, 158, 11, 0.14)', duration: 46, animIndex: 2 },
  { x: '18%', y: '84%', size: 190, color: 'rgba(15, 23, 42, 0.1)', duration: 38, animIndex: 0 },
];

export default function FloatingShapes() {
  return (
    <FloatingContainer>
      {shapes.map((shape, index) => (
        <FloatingShape
          key={index}
          $color={shape.color}
          $size={shape.size}
          $x={shape.x}
          $y={shape.y}
          $animIndex={shape.animIndex}
          $duration={shape.duration}
        />
      ))}
    </FloatingContainer>
  );
}
