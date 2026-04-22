import styled from "styled-components";

export const ProjectCardStyled = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  height: 100%;
  min-height: 420px;
  padding: 1.5rem;
  gap: 1rem;
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 6px;
    background: linear-gradient(90deg, rgba(14, 116, 144, 0.85) 0%, rgba(14, 116, 144, 0.28) 100%);
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    border-color: rgba(14, 116, 144, 0.35);
  }

  .link {
    display: flex;
    justify-content: flex-end;
    gap: 0.55rem;
    margin-bottom: 0.2rem;

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      padding: 0.45rem;
      border-radius: 10px;
      background: #f8fbfd;
      border: 1px solid var(--border-color);
      transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;

      &:hover {
        background: #ffffff;
        border-color: rgba(14, 116, 144, 0.45);
        transform: translateY(-1px);
      }

      img {
        height: 18px;
        width: 18px;
        filter: invert(16%) sepia(18%) saturate(892%) hue-rotate(174deg)
          brightness(92%) contrast(90%);
      }
    }
  }

  .description {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
    overflow: hidden;

    .title {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--text-primary);
      letter-spacing: 0.01em;
      line-height: 1.3;
      min-height: 1.8rem;
    }

    .description {
      font-size: 0.95rem;
      color: var(--text-secondary);
      line-height: 1.7;
      min-height: 125px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 6;
      -webkit-box-orient: vertical;
      text-overflow: ellipsis;
    }
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    justify-content: flex-start;
    margin-top: auto;
    min-height: 56px;
    align-content: flex-start;

    span {
      background: rgba(14, 116, 144, 0.09);
      color: var(--primary-dark);
      font-size: 0.76rem;
      font-weight: 600;
      letter-spacing: 0.03em;
      padding: 0.42rem 0.72rem;
      border-radius: 20px;
      border: 1px solid rgba(14, 116, 144, 0.2);
      user-select: none;
      transition: border-color 0.22s ease, background 0.22s ease, transform 0.22s ease;

      &:hover {
        background: rgba(14, 116, 144, 0.14);
        border-color: rgba(14, 116, 144, 0.35);
        transform: translateY(-1px);
        cursor: default;
      }
    }
  }

  @media (max-width: 900px) {
    max-width: 100%;
    min-height: 410px;
    padding: 1.35rem;
  }

  @media (max-width: 480px) {
    min-height: 392px;
    padding: 1.2rem;

    .description .title {
      font-size: 1.1rem;
    }

    .description .description {
      font-size: 0.9rem;
      min-height: 3rem;
    }

    .footer span {
      font-size: 0.72rem;
      padding: 0.35rem 0.68rem;
    }
  }
`;
