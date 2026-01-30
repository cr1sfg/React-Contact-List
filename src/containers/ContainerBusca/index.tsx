import { Aside, Image, Input, Font } from './style'
import imagemEscolhida from '../../image/agenda.jpg'
import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'

import { alteraTermo } from '../../store/reducers/filtro'

const ContainerBusca = () => {
  const dispatch = useDispatch()
  const { termo } = useSelector((state: RootReducer) => state.filtro)

  return (
    <Aside>
      <div>
        <Image src={imagemEscolhida} />
        <Font>Agenda de contatos online</Font>
        <Input
          value={termo}
          onChange={(evento) => dispatch(alteraTermo(evento.target.value))}
          type="text"
          placeholder="Buscar contato"
        />
      </div>
    </Aside>
  )
}

export default ContainerBusca
