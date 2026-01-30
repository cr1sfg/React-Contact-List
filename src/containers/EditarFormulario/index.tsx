import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { BarraAcoes, Botao, Font, Main } from '../../styles/EstiloGlobal'

import { Form } from '../Formulario/styles'

import { FormEvent, useEffect, useState } from 'react'
import Contatos from '../../models/Contato'
import { editar } from '../../store/reducers/contatos'
import { RootReducer } from '../../store'

const EditarFormulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const params = useParams()
  const idParam = params.id ? Number(params.id) : null

  const contato = useSelector((state: RootReducer) =>
    idParam ? state.contatos.itens.find((c) => c.id === idParam) : undefined
  )

  const [telefone, setTelefone] = useState('')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (contato) {
      setNome(String(contato.nome))
      setEmail(String(contato.email))
      setTelefone(String(contato.telefone))
    }
  }, [contato])

  const salvarEdicao = (evento: FormEvent) => {
    evento.preventDefault()
    if (!idParam || !contato) return
    const telefoneNumero = Number(telefone.replace(/\D/g, ''))
    const atualizado = new Contatos(nome, email, telefoneNumero, idParam)
    dispatch(editar(atualizado))
    navigate('/')
  }

  return (
    <Main>
      <Font>Editar contato</Font>
      <Form onSubmit={salvarEdicao}>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          type="text"
          placeholder="Nome"
          required
        />
        <input
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          type="tel"
          placeholder="(DDD) 99999-9999"
          required
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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

export default EditarFormulario
