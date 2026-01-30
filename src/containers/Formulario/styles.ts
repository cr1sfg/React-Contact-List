import styled from 'styled-components'

export const Form = styled.form`
  padding-top: 48px;

  input {
    margin-top: 20px;
    width: 80%;
    padding: 8px;
    text-align: center;
    font-size: 16px;
    border: none;
    color: #848282;

    &:focus {
      outline: none;
      border: 1px solid #ccc;
    }
  }
`
