import styled, { keyframes } from "styled-components";

const terminalBlink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

const floatDeco = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.12; }
  50% { transform: translateY(-12px) rotate(8deg); opacity: 0.22; }
`;

export const HeroStyled = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 100vh;
  padding: 7rem 8% 4rem;
  gap: 4rem;
  position: relative;
  overflow: clip;

  &::before {
    content: '';
    position: absolute;
    width: min(34vw, 420px);
    height: min(34vw, 420px);
    background: radial-gradient(circle, rgba(14, 116, 144, 0.1) 0%, transparent 72%);
    border-radius: 50%;
    top: -120px;
    right: -80px;
    z-index: 0;
    will-change: transform;
    transform: translateZ(0);
  }

  &::after {
    content: '';
    position: absolute;
    width: min(30vw, 360px);
    height: min(30vw, 360px);
    background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 72%);
    border-radius: 50%;
    bottom: -140px;
    left: -90px;
    z-index: 0;
    will-change: transform;
    transform: translateZ(0);
  }

  h1 {
    font-size: clamp(2.7rem, 7vw, 5.5rem);
    margin: 0.4rem 0;
    line-height: 1.1;
    background: var(--gradient-primary);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 52%;
    z-index: 1;

    p {
      font-size: 1.04rem;
      margin: 0.35rem 0;
      color: var(--text-secondary);
    }

    h3 {
      font-size: clamp(1.25rem, 2.4vw, 2rem);
      color: var(--primary-dark);
      margin: 0.35rem 0 0.9rem;
      font-weight: 600;
      position: relative;
      display: inline-block;
      min-height: 2.5rem;

      &::after {
        content: '';
        position: absolute;
        bottom: -0.35rem;
        left: 0;
        width: 70%;
        height: 2px;
        background: rgba(14, 116, 144, 0.4);
      }
    }

    .typewriter {
      .cursor {
        animation: blink 1s step-end infinite;
        color: var(--primary-dark);
        font-weight: 300;
      }
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    .greeting {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 1.02rem;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 0.25rem;
    }

    .small-resume {
      font-size: 1.02rem;
      color: var(--text-muted);
      margin: 0.85rem 0 0;
      max-width: 520px;
    }

    .hero-highlights {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
      margin-top: 1.1rem;
    }

    .highlight-pill {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      padding: 0.55rem 0.8rem;
      border-radius: 14px;
      background: rgba(14, 116, 144, 0.08);
      border: 1px solid rgba(14, 116, 144, 0.18);
      min-width: 140px;
    }

    .highlight-value {
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .highlight-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }
  }

  .hero-cta {
    display: flex;
    gap: 1rem;
    margin: 1.5rem 0 0.2rem;
    align-items: center;

    .cta-primary {
      height: 3.05rem;
      min-width: 11rem;
      padding: 0 1.7rem;
      border: 1px solid transparent;
      border-radius: 999px;
      background: var(--text-primary);
      color: #fff;
      font-weight: 600;
      font-size: 0.95rem;
      letter-spacing: 0.01em;
      box-shadow: var(--shadow-sm);
      transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;

      &:hover {
        transform: translateY(-1px);
        background: #1e293b;
        box-shadow: var(--shadow-md);
      }

      &:active {
        transform: translateY(0);
      }
    }

    .cta-secondary {
      height: 3.05rem;
      min-width: 10rem;
      padding: 0 1.5rem;
      border: 1.5px solid var(--border-color);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.85);
      color: var(--text-primary);
      font-weight: 600;
      font-size: 0.95rem;
      letter-spacing: 0.01em;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

      svg {
        flex-shrink: 0;
      }

      &:hover {
        transform: translateY(-1px);
        border-color: rgba(14, 116, 144, 0.5);
        box-shadow: var(--shadow-md);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }

  .socialmedia {
    display: flex;
    gap: 0.95rem;
    margin-top: 1.2rem;

    img {
      height: 1.2rem;
      width: 1.2rem;
      transition: transform 0.25s ease;
      filter: none;
      opacity: 0.88;
    }

    a {
      width: 2.35rem;
      height: 2.35rem;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: rgba(255, 255, 255, 0.9);
      display: inline-flex;
      justify-content: center;
      align-items: center;
      transition: border-color 0.25s ease, background 0.25s ease;

      &:hover {
        border-color: rgba(14, 116, 144, 0.5);
        background: #ffffff;

        img {
          transform: translateY(-1px) scale(1.04);
          opacity: 1;
        }
      }
    }
  }

  /* Code Window Visual */
  .hero-visual {
    width: 48%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
    position: relative;
  }

  .code-window {
    width: 100%;
    max-width: 480px;
    background: #1e293b;
    border-radius: 16px;
    overflow: hidden;
    box-shadow:
      0 25px 60px rgba(15, 23, 42, 0.25),
      0 0 0 1px rgba(255, 255, 255, 0.06) inset;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      inset: -1px;
      border-radius: 17px;
      padding: 1px;
      background: linear-gradient(135deg, rgba(14, 116, 144, 0.4), rgba(245, 158, 11, 0.2), rgba(14, 116, 144, 0.1));
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: exclude;
      -webkit-mask-composite: xor;
      pointer-events: none;
    }
  }

  .window-header {
    display: flex;
    align-items: center;
    padding: 0.85rem 1.2rem;
    background: rgba(15, 23, 42, 0.6);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .window-dots {
    display: flex;
    gap: 6px;
    margin-right: 1rem;

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;

      &.red { background: #ff5f56; }
      &.yellow { background: #ffbd2e; }
      &.green { background: #27c93f; }
    }
  }

  .window-title {
    font-family: 'DM Sans', monospace;
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.45);
    letter-spacing: 0.02em;
  }

  .window-spacer {
    flex: 1;
  }

  .window-body {
    padding: 1.2rem 0;
    font-family: 'JetBrains Mono', 'Fira Code', 'DM Sans', monospace;
    font-size: 0.82rem;
    line-height: 1.9;
  }

  .code-line {
    display: flex;
    align-items: center;
    padding: 0 1.2rem;
    transition: background 0.15s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.03);
    }
  }

  .line-number {
    color: rgba(255, 255, 255, 0.18);
    width: 2rem;
    text-align: right;
    margin-right: 1.2rem;
    font-size: 0.75rem;
    user-select: none;
    flex-shrink: 0;
  }

  .cursor-line {
    .terminal-cursor {
      color: rgba(14, 116, 144, 0.7);
      animation: ${terminalBlink} 1.2s step-end infinite;
      font-size: 0.9rem;
    }
  }

  /* Decorative Elements */
  .hero-decoration {
    position: absolute;
    inset: 0;
    pointer-events: none;

    .deco-bracket,
    .deco-curly,
    .deco-hash {
      position: absolute;
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      font-weight: 700;
      opacity: 0.1;
      color: var(--primary-color);
      will-change: transform;
    }

    .deco-bracket {
      top: -8%;
      right: 10%;
      font-size: 2.5rem;
      animation: ${floatDeco} 6s ease-in-out infinite;
    }

    .deco-curly {
      bottom: 5%;
      right: 30%;
      font-size: 2rem;
      animation: ${floatDeco} 8s ease-in-out infinite 1s;
    }

    .deco-hash {
      top: 30%;
      right: -5%;
      font-size: 3rem;
      animation: ${floatDeco} 7s ease-in-out infinite 2s;
    }
  }

  /* Responsive */
  @media (max-width: 1200px) {
    padding: 6.5rem 6% 4rem;

    h1 {
      font-size: clamp(2.6rem, 7vw, 4.8rem);
    }
  }

  @media (max-width: 992px) {
    gap: 2.4rem;
    padding: 6rem 5% 3.5rem;

    .hero-info {
      width: 54%;
    }

    .hero-visual {
      width: 46%;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 5.2rem 1.4rem 2.4rem;
    gap: 2.5rem;
    min-height: auto;

    .hero-info {
      width: 100%;
      align-items: center;
      text-align: center;

      h3::after {
        left: 50%;
        transform: translateX(-50%);
      }

      .hero-highlights {
        justify-content: center;
      }
    }

    .hero-visual {
      width: 92%;
      max-width: 420px;
    }

    .hero-cta {
      justify-content: center;
      flex-wrap: wrap;
    }

    h1 {
      font-size: clamp(2.35rem, 10vw, 4.2rem);
    }

    .greeting {
      justify-content: center;
    }

    .socialmedia {
      justify-content: center;
    }

    .hero-decoration {
      display: none;
    }
  }

  @media (max-width: 576px) {
    padding: 5rem 1rem 2rem;

    h1 {
      font-size: clamp(2rem, 11vw, 3.2rem);
    }

    .hero-info p {
      font-size: 1rem;
    }

    .hero-visual {
      width: 100%;
      max-width: 340px;
    }

    .hero-cta {
      flex-direction: column;
      width: 100%;

      a {
        width: 100%;
      }

      .cta-primary,
      .cta-secondary {
        width: 100%;
        min-width: unset;
      }
    }
  }

  @media (max-width: 480px) {
    .socialmedia img {
      height: 1.05rem;
      width: 1.05rem;
    }

    .code-window {
      .window-body {
        font-size: 0.72rem;
      }
    }
  }
`;
