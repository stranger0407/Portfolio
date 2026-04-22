import styled from "styled-components";
export const MobileMenuButtonStyled = styled.button`
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 2.4rem;
  height: 2.4rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 0.45rem;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.25s ease, background 0.25s ease;

  span {
    width: 100%;
    height: 2px;
    background: #1f2937;
    border-radius: 2px;
    transition: all 0.25s ease;
    transform-origin: center;

    &.open:nth-child(1) {
      transform: rotate(45deg) translate(4px, 4px);
      background: var(--primary-color);
    }

    &.open:nth-child(2) {
      opacity: 0;
      transform: translateX(10px);
    }

    &.open:nth-child(3) {
      transform: rotate(-45deg) translate(4px, -4px);
      background: var(--primary-color);
    }
  }

  &:hover {
    border-color: var(--primary-color);
    background: #f8fafc;

    span {
      background: var(--primary-dark);
    }
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;