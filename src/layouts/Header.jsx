import { AppBar, Toolbar, Typography } from '@mui/material'

// Layout: elemento visual sin lógica de negocio (va en App, no en el container).
// Izquierda: nombre de la empresa. Derecha: el lema.
function Header() {
  return (
    <AppBar position="static">
      <Toolbar className="d-flex justify-content-between flex-wrap">
        <Typography variant="h6" component="div">
          Rutas Sansanas
        </Typography>
        <Typography variant="subtitle1" component="div">
          Turismo consciente y sustentable
        </Typography>
      </Toolbar>
    </AppBar>
  )
}

export default Header
