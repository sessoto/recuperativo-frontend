# Rutas Sansanas — Certamen 1 Recuperativo (Desarrollo Front-End, USM)

| Alumno | Rol USM | Correo |
|---|---|---|
| Matías Ignacio Fernández Andía | 202229826-k | matias.fernandeza@usm.cl |

Sistema web para gestionar las reservas de excursiones ecológicas de la empresa **Rutas Sansanas**.
Hecho con React 19 + Vite, Material UI 9 (`@mui/material` y `@mui/icons-material`), Bootstrap (solo grilla y utilidades) y la fuente Roboto.

## Cómo ejecutarlo
Requiere Node 20.19+ o 22.12+ (`node -v`).
```bash
git clone https://github.com/sessoto/recuperativo-frontend.git
cd recuperativo-frontend
npm install      # solo la primera vez (crea node_modules)
npm run dev      # http://localhost:5173
```

## Qué hace
- **Barra de navegación (`AppBar`)**: "Rutas Sansanas" a la izquierda y el lema "Turismo consciente y sustentable" a la derecha.
- **Reservar Excursión** (formulario dentro de un `Card`):
  - Nombre del Cliente, Teléfono de Contacto (`type="number"`), Destino de la Excursión y Descripción de la Actividad Ecológica (`multiline`), todos con `TextField`;
  - Modalidad de Excursión con `RadioGroup` (Guiada / Autoguiada);
  - Tipo de Transporte con `Select` (`FormControl` + `InputLabel` + `Select`), obligatorio (Bicicleta, Coche Compartido, Autocar Ecológico, Otro);
  - Número de Participantes con `Slider` (enteros de 1 a 20);
  - Nivel de Dificultad Ecológica con `Rating` (de 1 a 5, mínimo 1 estrella);
  - botón **Registrar Reserva**, que agrega la reserva a la lista.
- **Estado de Reservas** (tabla MUI `Table`, `TableHead`, `TableBody`, `TableRow`, `TableCell`):
  - muestra el nombre, el teléfono, el destino, la descripción, la modalidad, los participantes y la dificultad;
  - muestra el tipo de transporte en un `Chip` de color: Bicicleta en verde (`success`), Coche Compartido en naranjo (`warning`), Autocar Ecológico en azul (`info`) y Otro sin color (`default`);
  - el botón **Cancelar Reserva** elimina esa reserva de la lista.
- Grilla de Bootstrap: el formulario y la tabla van lado a lado en pantallas grandes (`col-xl-4` / `col-xl-8`) y uno debajo del otro en pantallas chicas.
- **Tema visual:** oscuro por defecto, con un botón en la barra para cambiar a claro (la elección queda guardada en el navegador). La paleta es rosado pastel y morado oscuro pastel, definida en `src/theme.js` (`createTheme` + `ThemeProvider`). Los Chips de transporte mantienen los colores que pide el enunciado.

## Estructura (patrón Container / componentes presentacionales)
```
src/
├── main.jsx                          punto de partida (createRoot + ThemeProvider + CssBaseline)
├── theme.js                          tema MUI: oscuro / claro, rosado y morado pastel
├── App.jsx                           Header + ReservasContainer; maneja el modo oscuro / claro
├── index.css                         Roboto + Bootstrap (reboot, grid, utilities)
├── layouts/Header.jsx                AppBar con el nombre, el lema y el botón de tema
├── containers/ReservasContainer.jsx  dueño de la lista: useState([]), insertar (spread) y cancelar (filter)
└── components/
    ├── ReservaForm.jsx               formulario: un useState por campo; avisa al padre con onCreateReserva
    └── ReservasTable.jsx             tabla de reservas, Chip según el transporte y botón Cancelar Reserva
```

**Estado inmutable:**
- Registrar crea una lista nueva: `setReservas([...reservas, { ...reserva, id: crypto.randomUUID() }])`.
- Cancelar crea una lista sin la reserva elegida: `setReservas(reservas.filter((r) => r.id !== reserva.id))`.
