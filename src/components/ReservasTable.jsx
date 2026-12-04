import {
  Button, Card, CardContent, CardHeader, Chip, Paper, Rating,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material'

// Renderizado condicional: cada tipo de transporte tiene su color de Chip.
const colorTransporte = (transporte) => {
  switch (transporte) {
    case 'Bicicleta':
      return 'success'
    case 'Coche Compartido':
      return 'warning'
    case 'Autocar Ecológico':
      return 'info'
    default:
      return 'default' // Otro
  }
}

// Componente presentacional: recibe la lista por props y la pinta en una tabla.
// Para cancelar una reserva, AVISA al padre (el container es quien cambia el estado).
function ReservasTable({ reservas = [], onCancelar = () => {} }) {
  return (
    <Card>
      <CardHeader title="Estado de Reservas" />
      <CardContent>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Nombre del Cliente</TableCell>
                <TableCell>Teléfono de Contacto</TableCell>
                <TableCell>Destino de la Excursión</TableCell>
                <TableCell>Descripción de la Actividad Ecológica</TableCell>
                <TableCell>Modalidad y Participantes</TableCell>
                <TableCell>Tipo de Transporte</TableCell>
                <TableCell>Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reservas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ color: 'text.secondary' }}>
                    Aún no hay reservas registradas
                  </TableCell>
                </TableRow>
              ) : (
                reservas.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.nombre}</TableCell>
                    <TableCell>{r.telefono}</TableCell>
                    <TableCell>{r.destino}</TableCell>
                    <TableCell>{r.descripcion}</TableCell>
                    <TableCell>
                      {r.modalidad}
                      <br />
                      {r.participantes} {r.participantes === 1 ? 'participante' : 'participantes'}
                      <br />
                      Dificultad: <Rating value={r.dificultad} max={5} size="small" readOnly
                        className="align-middle" />
                    </TableCell>
                    <TableCell>
                      <Chip label={r.transporte} color={colorTransporte(r.transporte)} />
                    </TableCell>
                    <TableCell>
                      <Button size="small" variant="outlined" color="error" onClick={() => onCancelar(r)}>
                        Cancelar Reserva
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  )
}

export default ReservasTable
