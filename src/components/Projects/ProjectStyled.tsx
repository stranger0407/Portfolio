import styled from "styled-components";

export const ProjectStyled = styled.section`
  padding: 5.8rem 8%;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: auto;
  position: relative;

  h2 {
    color: var(--text-primary);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 2rem;
    text-align: center;
    letter-spacing: 0.01em;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: -0.65rem;
      left: 50%;
      transform: translateX(-50%);
      width: 72px;
      height: 3px;
      background: rgba(14, 116, 144, 0.35);
      border-radius: 4px;
    }
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
    justify-items: center;
    max-width: 1400px;
    width: 100%;
    margin-top: 1.2rem;
  }

  @media (max-width: 900px) {
    padding: 4.8rem 5%;

    h2 {
      font-size: 2.2rem;
      margin-bottom: 1.8rem;
    }

    .cards {
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.2rem;
    }
  }

  @media (max-width: 480px) {
    padding: 4rem 4%;

    h2 {
      font-size: 1.8rem;
      margin-bottom: 1.4rem;
    }

    .cards {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }
`;
