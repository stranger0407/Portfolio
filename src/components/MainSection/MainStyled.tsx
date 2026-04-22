import styled from "styled-components";

export const ContainerStyled = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-top: 70px;
  background: transparent;
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background:
      radial-gradient(circle at 18% 20%, rgba(14, 116, 144, 0.08) 0%, transparent 42%),
      radial-gradient(circle at 84% 84%, rgba(245, 158, 11, 0.08) 0%, transparent 44%);
    pointer-events: none;
    z-index: 0;
  }
  
  & > * {
    position: relative;
    z-index: 1;
  }
`;
