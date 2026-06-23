import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import SchoolIcon from '@mui/icons-material/School'
import { AppBar, Box, Toolbar, Typography } from '@mui/material'
import PropTypes from 'prop-types'

/**
 * Componente encargado de mostrar el encabezado institucional.
 * Objetivo: presentar el nombre del sistema y la fecha actual.
 * Props: recibe currentDate para mostrar la fecha formateada.
 * Funcionalidad: usa AppBar y Toolbar de Material UI para la navegacion superior.
 */
function Header({ currentDate }) {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Toolbar sx={{ gap: 2, py: 1 }}>
        <SchoolIcon fontSize="large" />
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            Sistema Auditoría a la Matrícula
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.86 }}>
            Seguimiento institucional de estudiantes auditados
          </Typography>
        </Box>
        <Box
          sx={{ alignItems: 'center', display: { xs: 'none', sm: 'flex' }, gap: 1 }}
        >
          <CalendarMonthIcon fontSize="small" />
          <Typography variant="body2">{currentDate}</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

Header.propTypes = {
  currentDate: PropTypes.string.isRequired,
}

export default Header
