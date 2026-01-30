import { Link } from 'react-router-dom'

import styled from 'styled-components'

export const Circulo = styled(Link)`
  display: block;
  height: 32px;
  width: 32px;
  background-color: transparent;
  text-align: center;
  align-content: center;
  color: black;
  text-decoration: none;
  border: 1px solid black;
  border-radius: 50%;
  position: absolute;
  right: 20px;
  top: 32px;
  font-size: 20px;
  font-weight: bold;
`
