import styled from "styled-components";

export const AboutStyled = styled.section`
  display: flex;
  padding: 5.6rem 8%;
  position: relative;
  flex-direction: column-reverse;
  min-height: auto;

  @media (min-width: 992px) {
    flex-direction: row;
    align-items: flex-start;
  }

  .about-info {
    flex: 3;
    padding-right: 2rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;

    p:first-child {
      font-size: clamp(2rem, 4vw, 2.7rem);
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    p {
      margin-bottom: 1rem;
      font-size: 1.03rem;
      line-height: 1.75;
      color: var(--text-secondary);
    }

    .summary-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-top: 0.4rem;

      span {
        background: rgba(14, 116, 144, 0.12);
        color: var(--primary-dark);
        padding: 0.35rem 0.75rem;
        border-radius: 999px;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        border: 1px solid rgba(14, 116, 144, 0.2);
      }
    }

    @media (max-width: 991px) {
      padding-right: 0;
    }
  }

  .about-img {
    flex: 2;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;

    img {
      max-width: 100%;
      height: auto;
      border-radius: 20px;
      box-shadow: var(--shadow-md);
      border: 1px solid rgba(14, 116, 144, 0.18);
      transition: transform 0.3s ease, box-shadow 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
      }
    }

    @media (max-width: 991px) {
      margin-bottom: 2rem;
    }
  }

  .info-grid {
    display: grid;
    gap: 1.2rem;
    margin: 1.6rem 0 0;

    @media (min-width: 1200px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .info-card {
    padding: 1.4rem 1.5rem;
    background: var(--bg-card);
    border-radius: 18px;
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 6px;
      height: 100%;
      background: var(--gradient-primary);
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
      border-color: rgba(14, 116, 144, 0.35);
    }

    h3 {
      font-size: 1.15rem;
      color: var(--text-primary);
      margin-bottom: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.01em;
    }

    h4 {
      font-size: 1.05rem;
      margin-bottom: 0.35rem;
      color: var(--text-primary);
      font-weight: 600;
    }

    .info-block {
      margin-bottom: 1rem;
    }

    .meta {
      margin-bottom: 0.2rem;
      font-size: 0.92rem;
      color: var(--text-muted);
    }

    ul {
      margin: 0.6rem 0 0;
      padding-left: 1.1rem;
      color: var(--text-secondary);
      font-size: 0.92rem;
      line-height: 1.65;

      li {
        margin-bottom: 0.35rem;
      }
    }

    .tag-list {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      padding-left: 0;
      margin-top: 0.7rem;

      li {
        background: rgba(14, 116, 144, 0.1);
        color: var(--primary-dark);
        padding: 0.4rem 0.8rem;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 600;
        border: 1px solid rgba(14, 116, 144, 0.2);
        margin-bottom: 0;
      }
    }
  }

  h3 {
    text-align: center;
    margin: 1.5rem 0 1.1rem;
    font-size: 1.55rem;
    color: var(--text-primary);
    font-weight: 700;
  }

  .hard-skills {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.7rem;
    margin-bottom: 1.6rem;
    width: 100%;
    max-width: 600px;

    @media (min-width: 576px) {
      grid-template-columns: repeat(5, 1fr);
      gap: 0.75rem;
    }

    @media (min-width: 768px) {
      grid-template-columns: repeat(5, 1fr);
      gap: 0.75rem;
      max-width: 500px;
    }

    @media (min-width: 992px) {
      grid-template-columns: repeat(4, 1fr);
      gap: 0.75rem;
      max-width: 100%;
    }

    .ability {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0.65rem;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
      box-shadow: var(--shadow-sm);
      position: relative;
      overflow: hidden;
      aspect-ratio: 1;
      min-height: 60px;

      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
        border-color: rgba(14, 116, 144, 0.4);
      }

      img {
        width: 100%;
        height: 100%;
        max-width: 33px;
        max-height: 33px;
        object-fit: contain;
        position: relative;
      }
    }
  }
`;
