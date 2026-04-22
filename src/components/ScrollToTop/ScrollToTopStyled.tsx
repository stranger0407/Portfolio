import styled from 'styled-components';

export const ScrollProgress = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, #0e7490 0%, #155e75 100%);
  z-index: 9999;
  transition: width 0.1s ease-out;
  box-shadow: 0 0 10px rgba(14, 116, 144, 0.22);
`;

export const ScrollToTopButton = styled.button`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid var(--border-color);
  color: var(--primary-dark);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
  overflow: hidden;

  &:hover {
    background: #ffffff;
    border-color: rgba(14, 116, 144, 0.45);
    transform: translateY(-1px);
  }

  svg {
    width: 21px;
    height: 21px;
  }

  .progress-ring {
    position: absolute;
    top: -2px;
    left: -2px;
    width: calc(100% + 4px);
    height: calc(100% + 4px);
    pointer-events: none;

    svg {
      width: 100%;
      height: 100%;
      
      circle {
        stroke: rgba(14, 116, 144, 0.7);
        opacity: 0.8;
        transition: stroke-dasharray 0.1s ease-out;
      }
    }
  }

  @media (max-width: 768px) {
    bottom: 1rem;
    right: 1rem;
    width: 42px;
    height: 42px;
  }
`;
