import Header from './layouts/Header'
import ReservasContainer from './containers/ReservasContainer'

// App solo arma la página: el header (layout) y el container con la lógica de reservas.
function App() {
  return (
    <>
      <Header />
      <ReservasContainer />
    </>
  )
}

export default App
