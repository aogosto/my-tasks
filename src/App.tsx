import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import GlobalStyle, { Container } from './styles'
import store from './store'
import Home from './pages/Home'
import Cadastre from './pages/Cadastre'
const routes = createBrowserRouter([
  {
    path: '/',
    element: <Home></Home>
  },
  {
    path: '/new',
    element: <Cadastre></Cadastre>
  }
])
function App() {
  return (
    <Provider store={store}>
      <GlobalStyle></GlobalStyle>
      <Container>
        <RouterProvider router={routes}></RouterProvider>
      </Container>
    </Provider>
  )
}

export default App
