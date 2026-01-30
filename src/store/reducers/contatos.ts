import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contatos from '../../models/Contato'

const contatosSlice = createSlice({
  name: 'contatos',
  initialState: {
    itens: [
      new Contatos(
        'Contato modelo',
        'contatomodelo@exemplo.com',
        99999999999,
        1
      )
    ]
  },
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(
        (contato) => contato.id != action.payload
      )
    },
    cadastrar: (state, action: PayloadAction<Contatos>) => {
      const contatoJaExiste = state.itens.find(
        (contato) => contato.telefone === action.payload.telefone
      )

      if (contatoJaExiste) {
        alert('Já existe contato com este número')
      } else {
        state.itens.push(action.payload)
      }
    },
    editar: (state, action: PayloadAction<Contatos>) => {
      const contatoJaExiste = state.itens.find(
        (contato) =>
          contato.telefone === action.payload.telefone &&
          contato.id !== action.payload.id
      )
      if (contatoJaExiste) {
        alert('Já existe contato com este número')
        return
      }
      const idx = state.itens.findIndex((c) => c.id === action.payload.id)
      if (idx !== -1) {
        state.itens[idx] = action.payload
      }
    }
  }
})

export const { remover, cadastrar, editar } = contatosSlice.actions

export default contatosSlice.reducer
