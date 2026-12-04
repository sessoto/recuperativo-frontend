import { AppBar, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import HikingIcon from '@mui/icons-material/Hiking'
import LightModeIcon from '@mui/icons-material/LightMode'

// Layout: elemento visual sin lógica de negocio (va en App, no en el container).
// Izquierda: nombre de la empresa. Derecha: el lema y el botón de tema.
// El botón de tema solo avisa al padre (onAlternarModo); no guarda estado propio.
function Header({ modo = 'dark', onAlternarModo = () => {} }) {
  const textoTema = modo === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'

  return (
    <AppBar position="sticky">
      <Toolbar className="gap-2 flex-wrap py-2 py-sm-0">
        <HikingIcon />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Rutas Sansanas
        </Typography>
        <Typography variant="subtitle1" component="div">
          Turismo consciente y sustentable
        </Typography>
        <Tooltip title={textoTema}>
          <IconButton color="inherit" onClick={onAlternarModo} aria-label={textoTema}>
            {modo === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  )
}

export default Header
