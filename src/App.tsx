import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import EstiloGlobal, { Container1 } from './styles/EstiloGlobal'
import store from './store'

import Home from './pages/Home'
import Cadastro from './pages/Cadastro'
import Editar from './pages/Editar'

const rotas = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/novo',
    element: <Cadastro />
  },
  {
    path: '/editar/:id',
    element: <Editar />
  }
])

function App() {
  return (
    <Provider store={store}>
      <EstiloGlobal />
      <Container1>
        <RouterProvider router={rotas} />
      </Container1>
    </Provider>
  )
}

export default App
