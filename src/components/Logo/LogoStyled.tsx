import styled from "styled-components";
export const LogoStyled = styled.div`
  p {
    font-size: 1.32rem;
    font-weight: 700;
    margin: 0;
    color: var(--text-primary);
    font-family: 'Syne', sans-serif;
    cursor: pointer;
    transition: color 0.25s ease, transform 0.25s ease;
    letter-spacing: 0.02em;

    &:hover {
      transform: translateY(-1px);
      color: var(--primary-dark);
    }
  }
`;