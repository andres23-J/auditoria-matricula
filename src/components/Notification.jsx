import { Alert, Snackbar } from '@mui/material'
import PropTypes from 'prop-types'

/**
 * Componente encargado de mostrar notificaciones.
 * Objetivo: informar al usuario cuando una accion se completa correctamente.
 * Props: recibe apertura, mensaje, severidad y funcion de cierre.
 * Funcionalidad: presenta Snackbar con Alert de Material UI.
 */
function Notification({ open, message, severity = 'success', onClose }) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert onClose={onClose} severity={severity} variant="filled" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  )
}

Notification.propTypes = {
  open: PropTypes.bool.isRequired,
  message: PropTypes.string.isRequired,
  severity: PropTypes.oneOf(['success', 'info', 'warning', 'error']),
  onClose: PropTypes.func.isRequired,
}

export default Notification
