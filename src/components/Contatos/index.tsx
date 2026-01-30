import { useDispatch } from 'react-redux'
import React, { useState } from 'react'

import * as S from './styles'
import { BarraAcoes, Botao } from '../../styles/EstiloGlobal'

import { remover } from '../../store/reducers/contatos'
import ContatosClass from '../../models/Contato'
import { useNavigate } from 'react-router-dom'

type Props = ContatosClass

const Contatos = ({ email, telefone, nome, id }: Props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [showButton, setShowButton] = useState(false)
  const clickButton = () => {
    setShowButton(!showButton)
  }

  return (
    <S.Card onClick={clickButton}>
      <S.Nome>{nome}</S.Nome>
      <S.Telefone>{telefone}</S.Telefone>
      <S.Email>{email}</S.Email>
      {showButton && (
        <BarraAcoes>
          <Botao onClick={() => navigate(`/editar/${id}`)}>Editar</Botao>
          <Botao type="button" onClick={() => dispatch(remover(id))}>
            Excluir
          </Botao>
        </BarraAcoes>
      )}
    </S.Card>
  )
}

export default Contatos
