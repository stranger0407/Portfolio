import styled from "styled-components";

export const ContactStyled = styled.section`
  padding: 5.8rem 5%;
  min-height: auto;
  position: relative;
  background: transparent;

  .contact-header {
    text-align: center;
    margin-bottom: 2.6rem;

    h2 {
      font-size: clamp(2.2rem, 4vw, 3.2rem);
      color: var(--text-primary);
      font-weight: 700;
      margin-bottom: 0.75rem;
      position: relative;
      display: inline-block;

      &::after {
        content: '';
        position: absolute;
        bottom: -0.55rem;
        left: 50%;
        transform: translateX(-50%);
        width: 74px;
        height: 3px;
        background: rgba(14, 116, 144, 0.35);
        border-radius: 6px;
      }
    }

    .subtitle {
      font-size: 1.03rem;
      color: var(--text-secondary);
      margin-top: 1rem;
      font-weight: 400;
    }
  }

  .contact-container {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 4rem;
    max-width: 1400px;
    margin: 0 auto;
    align-items: start;

    @media (max-width: 992px) {
      grid-template-columns: 1fr;
      gap: 3rem;
    }
  }

  .contact-info-section {
    .info-header {
      margin-bottom: 1.4rem;

      h3 {
        font-size: 1.3rem;
        color: var(--text-primary);
        margin-bottom: 0.45rem;
        font-weight: 700;
      }

      p {
        color: var(--text-muted);
        font-size: 0.95rem;
      }
    }

    .contact-cards {
      display: grid;
      gap: 0.9rem;
      margin-bottom: 1.4rem;
    }

    .contact-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.1rem;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 14px;
      transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
      cursor: pointer;
      text-decoration: none;
      position: relative;
      overflow: hidden;

      &:hover {
        border-color: rgba(14, 116, 144, 0.35);
        box-shadow: var(--shadow-md);
        transform: translateY(-2px);

        .icon-wrapper {
          transform: scale(1.02);
        }
      }

      .icon-wrapper {
        min-width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        transition: transform 0.3s ease;
        box-shadow: 0 8px 18px rgba(15, 23, 42, 0.12);

        .icon {
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }
      }

      .card-content {
        flex: 1;

        h4 {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
          font-weight: 600;
        }

        p {
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 400;
        }
      }
    }

    .social-connect {
      text-align: center;
      padding: 1.15rem;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 14px;
      box-shadow: var(--shadow-sm);

      p {
        color: var(--text-secondary);
        margin-bottom: 0.9rem;
        font-size: 0.95rem;
      }

      .social-links {
        display: flex;
        justify-content: center;
        gap: 0.8rem;

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8fbfd;
          border: 1px solid var(--border-color);
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
          color: var(--text-secondary);

          svg {
            width: 18px;
            height: 18px;
          }

          &:hover {
            transform: translateY(-1px);
            border-color: rgba(14, 116, 144, 0.35);
          }

          &.linkedin:hover {
            background: #0077b5;
            color: white;
          }

          &.github:hover {
            background: #333;
            color: white;
          }

          &.leetcode:hover {
            background: #FFA116;
            color: white;
          }
        }
      }
    }
  }

  .contact-form-section {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 18px;
    padding: 2rem 1.7rem;
    box-shadow: var(--shadow-sm);
    position: relative;
    overflow: hidden;

    .form-header {
      margin-bottom: 1.2rem;

      h3 {
        font-size: 1.3rem;
        color: var(--text-primary);
        margin-bottom: 0.35rem;
        font-weight: 700;
      }

      p {
        color: var(--text-muted);
        font-size: 0.95rem;
      }
    }
  }

  @media (max-width: 768px) {
    padding: 4.4rem 3%;

    .contact-header {
      margin-bottom: 2rem;

      .subtitle {
        font-size: 0.98rem;
      }
    }

    .contact-card {
      padding: 0.9rem;

      .icon-wrapper {
        min-width: 40px;
        height: 40px;
        font-size: 1.05rem;
      }
    }

    .contact-form-section {
      padding: 1.4rem 1rem;
    }
  }
`;