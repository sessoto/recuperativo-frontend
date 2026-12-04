import { useColorScheme } from '@mui/material/styles'
import Header from './layouts/Header'
import ReservasContainer from './containers/ReservasContainer'

// App solo arma la página: el header (layout) y el container con la lógica de reservas.
// También maneja el tema (oscuro / claro) y se lo entrega al header por props.
function App() {
  const { mode, systemMode, setMode } = useColorScheme()
  const modo = (mode === 'system' ? systemMode : mode) ?? 'dark'
  const alternarModo = () => setMode(modo === 'dark' ? 'light' : 'dark')

  return (
    <>
      <Header modo={modo} onAlternarModo={alternarModo} />
      <ReservasContainer />
    </>
  )
}

export default App
