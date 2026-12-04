import { useState } from 'react'
import { Alert, Snackbar } from '@mui/material'
import ReservaForm from '../components/ReservaForm'
import ReservasTable from '../components/ReservasTable'

// Container: ÚNICO dueño de la lista de reservas. Orquesta a sus hijos con props y handlers.
function ReservasContainer() {
  const [reservas, setReservas] = useState([])
  const [avisoVisible, setAvisoVisible] = useState(false)

  // Insertar: lista nueva con lo anterior (spread) + la reserva con un id único
  const handleCreate = (reserva) => {
    setReservas([...reservas, { ...reserva, id: crypto.randomUUID() }])
    setAvisoVisible(true)
  }

  // Cancelar: lista nueva sin la reserva elegida (filter no modifica la original)
  const handleCancelar = (reserva) => {
    setReservas(reservas.filter((r) => r.id !== reserva.id))
  }

  return (
    <>
      <div className="container-fluid mt-4 px-4">
        <div className="row">
          <div className="col-12 col-xl-4 mb-4">
            <ReservaForm onCreateReserva={handleCreate} />
          </div>
          <div className="col-12 col-xl-8 mb-4">
            <ReservasTable reservas={reservas} onCancelar={handleCancelar} />
          </div>
        </div>
      </div>

      <Snackbar open={avisoVisible} autoHideDuration={2500} onClose={() => setAvisoVisible(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => setAvisoVisible(false)}>
          Reserva registrada
        </Alert>
      </Snackbar>
    </>
  )
}

export default ReservasContainer
