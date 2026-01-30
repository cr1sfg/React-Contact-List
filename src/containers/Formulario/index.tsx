import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { BarraAcoes, Botao, Font, Main } from '../../styles/EstiloGlobal'
import { Form } from './styles'

import { FormEvent, useState } from 'react'
import Contatos from '../../models/Contato'
import { cadastrar } from '../../store/reducers/contatos'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [telefone, setTelefone] = useState('')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const telefoneNumero = Number(telefone.replace(/\D/g, ''))

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()
    const id = Date.now()
    const contatoParaAdicionar = new Contatos(nome, email, telefoneNumero, id)

    dispatch(cadastrar(contatoParaAdicionar))
    setNome('')
    setEmail('')
    setTelefone('')
    navigate('/')
  }

  return (
    <Main>
      <Font>Novo contato</Font>
      <Form onSubmit={cadastrarContato}>
        <input
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          type="text"
          placeholder="Nome"
          required
        />
        <input
          value={telefone}
          onChange={(evento) => setTelefone(evento.target.value)}
          type="tel"
          placeholder="(DDD) 99999-9999"
          required
        />
        <input
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          type="email"
          placeholder="exemplo@exemplo.com"
          required
        />
        <BarraAcoes>
          <Botao type="submit">Salvar</Botao>
          <Botao type="button" onClick={() => navigate('/')}>
            Cancelar
          </Botao>
        </BarraAcoes>
      </Form>
    </Main>
  )
}

export default Formulario
