import styled from "styled-components";

export const GitHubHighlightsStyled = styled.section`
  margin-top: 3.5rem;
  width: 100%;
  max-width: 1400px;

  .github-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.6rem;

    h3 {
      font-size: 1.6rem;
      color: var(--text-primary);
      margin-bottom: 0.35rem;
    }

    p {
      color: var(--text-muted);
      font-size: 0.95rem;
    }

    a {
      padding: 0.55rem 1rem;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: #ffffff;
      color: var(--text-primary);
      font-weight: 600;
      font-size: 0.85rem;
      text-decoration: none;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

      &:hover {
        transform: translateY(-1px);
        border-color: rgba(14, 116, 144, 0.4);
        box-shadow: var(--shadow-md);
      }
    }
  }

  .state {
    padding: 1.2rem;
    border-radius: 14px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    color: var(--text-secondary);
    text-align: center;
  }

  .state.error {
    color: #b91c1c;
    border-color: rgba(185, 28, 28, 0.2);
  }

  .stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-bottom: 1.8rem;
  }

  .stat-card {
    padding: 1rem 1.2rem;
    border-radius: 16px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);

    .stat-value {
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.3rem;
    }

    .stat-label {
      font-size: 0.85rem;
      color: var(--text-muted);
    }
  }

  .repo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1rem;
  }

  .repo-card {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    padding: 1.1rem 1.2rem;
    border-radius: 16px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    text-decoration: none;
    color: inherit;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      border-color: rgba(14, 116, 144, 0.35);
      box-shadow: var(--shadow-md);
    }

    h4 {
      font-size: 1rem;
      color: var(--text-primary);
    }

    p {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.5;
      min-height: 2.6rem;
    }

    .repo-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      font-size: 0.78rem;
      color: var(--text-muted);

      span {
        background: rgba(14, 116, 144, 0.08);
        padding: 0.25rem 0.55rem;
        border-radius: 999px;
        border: 1px solid rgba(14, 116, 144, 0.18);
      }
    }
  }
`;
