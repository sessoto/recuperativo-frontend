import { createTheme } from '@mui/material/styles'

// Tema de la aplicación: oscuro por defecto, con opción de cambiar a claro.
// Paleta: rosado pastel y morado oscuro pastel. Los Chips de transporte mantienen
// verde / naranjo / azul (success / warning / info), como pide el enunciado.
const theme = createTheme({
  // El modo se guarda como atributo data-bs-theme en <html>: así MUI y Bootstrap usan el mismo modo
  cssVariables: { colorSchemeSelector: '[data-bs-theme="%s"]' },
  defaultColorScheme: 'dark',
  colorSchemes: {
    dark: {
      palette: {
        primary: { main: '#f4b6cf' }, // rosado pastel
        secondary: { main: '#b9a3dd' }, // lila pastel
        background: { default: '#1b1523', paper: '#251d30' },
        AppBar: { darkBg: '#2d2340', darkColor: '#f6eaf2' },
      },
    },
    light: {
      palette: {
        primary: { main: '#6e5a8f' }, // morado oscuro pastel
        secondary: { main: '#c86f98' }, // rosado
        background: { default: '#fbf7fa', paper: '#ffffff' },
      },
    },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif' },
})

export default theme
