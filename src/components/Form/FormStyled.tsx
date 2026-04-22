import styled from "styled-components";

export const FormStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  align-items: center;
  width: 100%;
  max-width: 600px;
  margin: 0.6rem auto 0;
  
  #form {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    align-items: stretch;
    width: 100%;
  }
  
  #email,
  #name,
  #messege {
    padding: 0.82rem 0.95rem;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    background: #fbfdff;
    color: var(--text-primary);
    font-size: 0.95rem;
    font-family: 'DM Sans', sans-serif;
    transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
    outline: none;

    &::placeholder {
      color: var(--text-muted);
    }

    &:focus {
      border-color: rgba(14, 116, 144, 0.48);
      box-shadow: 0 0 0 3px rgba(14, 116, 144, 0.12);
      background: #ffffff;
    }

    &:hover {
      border-color: rgba(14, 116, 144, 0.34);
    }
  }
  
  #email,
  #name {
    height: 3rem;
    width: 100%;
  }
  
  #messege {
    min-height: 10rem;
    width: 100%;
    resize: vertical;
    padding-top: 0.88rem;
    word-wrap: break-word;
    line-height: 1.7;
  }
  
  button {
    height: 2.95rem;
    min-width: 10rem;
    padding: 0 1.4rem;
    background: var(--text-primary);
    color: white;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    align-self: center;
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

  span {
    font-size: 0.88rem;
    color: var(--text-muted);
  }
  
  @media (max-width: 768px) {
    max-width: 100%;
    padding: 0;
  }
  
  @media (max-width: 600px) {
    #email,
    #name {
      height: 2.8rem;
      font-size: 0.95rem;
    }
    
    #messege {
      min-height: 9rem;
      font-size: 0.92rem;
    }
    
    button {
      height: 2.7rem;
      min-width: 8rem;
      font-size: 0.88rem;
    }
  }
`;
