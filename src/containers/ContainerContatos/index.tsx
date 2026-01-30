import { useSelector } from 'react-redux'
import Contatos from '../../components/Contatos'
import { Main, Font } from '../../styles/EstiloGlobal'
import { RootReducer } from '../../store'

import BotaoAdicionar from '../../components/BotaoAdicionar'

const ContainerContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo } = useSelector((state: RootReducer) => state.filtro)

  const filtrarContatos = () => {
    return itens.filter(
      (item) =>
        item.nome.toLocaleLowerCase().search(termo.toLocaleLowerCase()) >= 0
    )
  }
  return (
    <Main>
      <Font>Lista de contatos</Font>
      <ul>
        {filtrarContatos().map((c) => (
          <li key={c.telefone}>
            <Contatos
              id={c.id}
              nome={c.nome}
              email={c.email}
              telefone={c.telefone}
            />
          </li>
        ))}
      </ul>
      <BotaoAdicionar />
    </Main>
  )
}

export default ContainerContatos
