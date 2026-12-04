import { useState } from 'react'
import {
  Button, Card, CardActions, CardContent, CardHeader, FormControl, FormControlLabel,
  FormLabel, InputLabel, MenuItem, Radio, RadioGroup, Rating, Select, Slider, TextField, Typography,
} from '@mui/material'

const modalidades = ['Guiada', 'Autoguiada']
const transportes = ['Bicicleta', 'Coche Compartido', 'Autocar Ecológico', 'Otro']

// Componente presentacional: maneja SU formulario (un useState por campo) y AVISA al padre.
// No guarda la lista de reservas: eso lo hace el container.
function ReservaForm({ onCreateReserva = () => {} }) {
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [destino, setDestino] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [modalidad, setModalidad] = useState('Guiada')
  const [transporte, setTransporte] = useState('')
  const [participantes, setParticipantes] = useState(1)
  const [dificultad, setDificultad] = useState(1)

  const limpiarFormulario = () => {
    setNombre('')
    setTelefono('')
    setDestino('')
    setDescripcion('')
    setModalidad('Guiada')
    setTransporte('')
    setParticipantes(1)
    setDificultad(1)
  }

  // El <form> usa la validación propia del navegador: el FormControl del Select es "required",
  // así que no se puede registrar sin elegir el tipo de transporte.
  const handleSubmit = (e) => {
    e.preventDefault()
    const reserva = {
      nombre,
      telefono,
      destino,
      descripcion,
      modalidad,
      transporte,
      participantes,
      dificultad,
    }
    onCreateReserva(reserva)
    limpiarFormulario()
  }

  return (
    <Card raised>
      <CardHeader title="Reservar Excursión" />
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="mb-3">
            <TextField label="Nombre del Cliente" fullWidth value={nombre}
              onChange={(e) => setNombre(e.target.value)} />
          </div>
          <div className="mb-3">
            <TextField label="Teléfono de Contacto" type="number" fullWidth value={telefono}
              slotProps={{ htmlInput: { min: 0 } }}
              onChange={(e) => setTelefono(e.target.value)} />
          </div>
          <div className="mb-3">
            <TextField label="Destino de la Excursión" fullWidth value={destino}
              onChange={(e) => setDestino(e.target.value)} />
          </div>
          <div className="mb-3">
            <TextField label="Descripción de la Actividad Ecológica" multiline minRows={3} fullWidth
              placeholder="Ej: senderismo, avistamiento de fauna, reforestación…"
              value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
          </div>

          <FormControl className="mb-3">
            <FormLabel>Modalidad de Excursión</FormLabel>
            <RadioGroup row value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
              {modalidades.map((m) => (
                <FormControlLabel key={m} value={m} control={<Radio />} label={m} />
              ))}
            </RadioGroup>
          </FormControl>

          <div className="mb-3">
            <FormControl fullWidth required>
              <InputLabel id="transporte-label">Tipo de Transporte</InputLabel>
              <Select labelId="transporte-label" label="Tipo de Transporte *" value={transporte}
                onChange={(e) => setTransporte(e.target.value)}>
                {transportes.map((t) => (
                  <MenuItem key={t} value={t}>{t}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          <div className="mb-3">
            <Typography gutterBottom>Número de Participantes: {participantes}</Typography>
            <Slider value={participantes} min={1} max={20} step={1} marks
              valueLabelDisplay="auto" aria-label="Número de Participantes"
              onChange={(e, valor) => setParticipantes(valor)} />
          </div>

          <div>
            <Typography component="legend">Nivel de Dificultad Ecológica</Typography>
            {/* Al tocar la misma estrella el Rating envía null: lo ignoramos para que el mínimo sea 1 */}
            <Rating name="dificultad" value={dificultad} max={5}
              onChange={(e, valor) => {
                if (valor !== null) setDificultad(valor)
              }} />
          </div>
        </CardContent>
        <CardActions>
          <Button type="submit" fullWidth variant="contained">Registrar Reserva</Button>
        </CardActions>
      </form>
    </Card>
  )
}

export default ReservaForm
