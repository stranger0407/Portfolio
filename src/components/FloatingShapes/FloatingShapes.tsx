import styled from 'styled-components';
import { motion } from 'motion/react';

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
`;

const FloatingShape = styled(motion.div)<{ $color: string; $size: number }>`
  position: absolute;
  width: ${props => props.$size}px;
  height: ${props => props.$size}px;
  border-radius: 50%;
  background: ${props => props.$color};
  filter: blur(72px);
  opacity: 0.3;
`;

const shapes = [
  { x: '10%', y: '18%', size: 260, color: 'rgba(14, 116, 144, 0.22)', duration: 34 },
  { x: '84%', y: '12%', size: 220, color: 'rgba(14, 116, 144, 0.16)', duration: 40 },
  { x: '74%', y: '72%', size: 300, color: 'rgba(245, 158, 11, 0.14)', duration: 46 },
  { x: '18%', y: '84%', size: 190, color: 'rgba(15, 23, 42, 0.1)', duration: 38 },
];

export default function FloatingShapes() {
  return (
    <FloatingContainer>
      {shapes.map((shape, index) => (
        <FloatingShape
          key={index}
          $color={shape.color}
          $size={shape.size}
          initial={{ 
            x: shape.x, 
            y: shape.y,
            scale: 1
          }}
          animate={{
            x: [shape.x, `calc(${shape.x} + 20px)`, `calc(${shape.x} - 16px)`, shape.x],
            y: [shape.y, `calc(${shape.y} - 14px)`, `calc(${shape.y} + 18px)`, shape.y],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </FloatingContainer>
  );
}
