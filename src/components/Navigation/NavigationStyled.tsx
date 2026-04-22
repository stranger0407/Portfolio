import styled from "styled-components";

export const NavigationStyled = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  a {
    text-decoration: none;
    color: var(--text-secondary);
    font-weight: 600;
    font-size: 0.95rem;
    letter-spacing: 0.01em;
    position: relative;
    transition: color 0.25s ease;
    padding: 0.35rem 0;

    &::after {
      content: '';
      position: absolute;
      bottom: -0.4rem;
      left: 0;
      width: 0;
      height: 2px;
      border-radius: 4px;
      background: var(--gradient-primary);
      transition: width 0.25s ease;
    }

    &:hover {
      color: var(--primary-dark);

      &::after {
        width: 65%;
      }
    }

    &.active {
      color: var(--primary-dark);

      &::after {
        width: 100%;
      }
    }
  }

  button {
    background: var(--text-primary);
    color: #ffffff;
    border: 1px solid transparent;
    padding: 0.65rem 1.35rem;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.9rem;
    letter-spacing: 0.01em;
    transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;

    &:hover {
      transform: translateY(-1px);
      background: #1e293b;
      box-shadow: 0 10px 22px rgba(30, 41, 59, 0.26);
    }

    &:active {
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    position: fixed;
    top: 69px;
    right: -100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    background: rgba(255, 255, 255, 0.97);
    width: min(320px, 82vw);
    height: calc(100vh - 69px);
    padding: 1.4rem;
    box-shadow: -14px 0 36px rgba(15, 23, 42, 0.18);
    transition: right 0.3s ease;
    z-index: 999;
    border-left: 1px solid var(--border-color);

    &.open {
      right: 0;
    }

    a {
      width: 100%;
      padding: 0.95rem 0;
      border-bottom: 1px solid var(--border-color);
      font-size: 1rem;

      &:last-of-type {
        border-bottom: none;
      }

      &::after {
        bottom: 0.35rem;
        left: 0;
        transform: none;
      }

      &:hover {
        transform: none;
      }
    }

    button {
      margin-top: 0.75rem;
      width: 100%;
      padding: 0.85rem;
      border-radius: 12px;
    }
  }
`;