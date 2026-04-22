import styled, { keyframes } from 'styled-components';
import { motion } from 'motion/react';

const wave = keyframes`
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-3px) scale(1.08);
  }
`;

const glow = keyframes`
  0%, 100% {
    opacity: 0.35;
    box-shadow: 0 0 0 rgba(14, 116, 144, 0);
  }
  50% {
    opacity: 0.8;
    box-shadow: 0 0 10px rgba(14, 116, 144, 0.28);
  }
`;

const lineExpand = keyframes`
  0% {
    transform: scaleX(0);
    opacity: 0;
  }
  100% {
    transform: scaleX(1);
    opacity: 0.5;
  }
`;

export const SectionDividerStyled = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
  padding: 2rem 0;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(14, 116, 144, 0.65);
    animation: ${wave} 1.5s ease-in-out infinite, ${glow} 2s ease-in-out infinite;
    
    &:nth-child(2) {
      animation-delay: 0.15s;
    }
    
    &:nth-child(3) {
      animation-delay: 0.3s;
    }
    
    &:nth-child(4) {
      animation-delay: 0.45s;
    }
    
    &:nth-child(5) {
      animation-delay: 0.6s;
    }
    
    &:nth-child(6) {
      animation-delay: 0.75s;
    }
    
    &:nth-child(7) {
      animation-delay: 0.9s;
    }
  }

  .line {
    flex: 1;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(100, 116, 139, 0.45) 20%,
      rgba(14, 116, 144, 0.45) 50%,
      rgba(100, 116, 139, 0.45) 80%,
      transparent 100%
    );
    opacity: 0.9;
    animation: ${lineExpand} 1s ease-out forwards;
    
    &:first-child {
      transform-origin: right;
    }
    
    &:last-child {
      transform-origin: left;
    }
  }
`;

export default function SectionDivider() {
  return (
    <SectionDividerStyled
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <span className="line" />
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="line" />
    </SectionDividerStyled>
  );
}
