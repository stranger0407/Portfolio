import styled from "styled-components";

export const HeaderStyled = styled.section`
  display: flex;
  padding: 0.9rem 5%;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 8px 26px rgba(15, 23, 42, 0.08);
  transition: background 0.25s ease, box-shadow 0.25s ease, padding 0.25s ease;

  &.scrolled {
    padding: 0.75rem 5%;
    background: rgba(255, 255, 255, 0.92);
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.11);
  }

  @media (max-width: 768px) {
    padding: 0.9rem 1.2rem;

    &.scrolled {
      padding: 0.8rem 1.2rem;
    }
  }
`;



