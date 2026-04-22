import styled from "styled-components";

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
    width: 56%;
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
  }

  .contact-info {
    margin: 1.5rem 0 0.2rem;

    button {
      height: 3.05rem;
      min-width: 12rem;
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

  .hero-img {
    width: 44%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;

    div {
      position: relative;

      &::before {
        content: '';
        position: absolute;
        inset: -16px;
        background: linear-gradient(135deg, rgba(14, 116, 144, 0.11) 0%, rgba(245, 158, 11, 0.11) 100%);
        border-radius: 28px;
        filter: blur(30px);
        z-index: -1;
      }
    }

    img {
      max-width: 100%;
      height: auto;
      border-radius: 24px;
      filter: drop-shadow(0 20px 34px rgba(15, 23, 42, 0.16));
      border: 1px solid rgba(14, 116, 144, 0.15);
    }
  }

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

    .hero-img {
      width: 46%;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    padding: 5.2rem 1.4rem 2.4rem;
    gap: 2rem;
    min-height: auto;

    .hero-info {
      width: 100%;
      align-items: center;
      text-align: center;

      h3::after {
        left: 50%;
        transform: translateX(-50%);
      }
    }

    .hero-img {
      width: 84%;
      max-width: 420px;
    }

    h1 {
      font-size: clamp(2.35rem, 10vw, 4.2rem);
    }

    .greeting {
      justify-content: center;
    }

    .contact-info button {
      min-width: 11.2rem;
    }

    .socialmedia {
      justify-content: center;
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

    .hero-img {
      width: 100%;
      max-width: 320px;
    }
  }

  @media (max-width: 480px) {
    .socialmedia img {
      height: 1.05rem;
      width: 1.05rem;
    }

    .hero-img {
      max-width: 280px;
    }

    .contact-info button {
      min-width: 10rem;
      height: 2.8rem;
      font-size: 0.92rem;
    }
  }
`;
