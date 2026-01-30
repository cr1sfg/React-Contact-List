import styled, { createGlobalStyle } from 'styled-components'

export const EstiloGlobal = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

    body {
      background-color: #2c3242;
      display: grid;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
`

export const Container1 = styled.div`
  display: flex;
  gap: 20px;
`

export const Main = styled.main`
  position: relative;
  padding-bottom: 70px;
  width: 400px;
  height: 500px;
  background-color: #fff;
  text-align: center;
  padding-top: 10px;
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
  overflow-y: scroll;

  div {
    padding-top: 20px;
    color: #848282;

    h4 {
      padding-top: 16px;
    }
  }
`

export const Font = styled.h3`
  font-family: 'Parisienne', cursive;
  font-weight: 400;
  font-style: normal;
  font-size: 2em;
  padding-top: 20px;
  padding-bottom: 8px;
`

export const BarraAcoes = styled.div`
  padding-bottom: 8px;
`

export const Botao = styled.button`
  font-weight: bold;
  color: #ccc;
  padding: 8px 24px;
  margin: auto 28px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  cursor: pointer;
  background-color: transparent;

  &:hover {
    background-color: #ccc;
    color: #fff;
  }
`

export default EstiloGlobal
