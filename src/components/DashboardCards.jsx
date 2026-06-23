import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn'
import GroupsIcon from '@mui/icons-material/Groups'
import ManageSearchIcon from '@mui/icons-material/ManageSearch'
import PersonOffIcon from '@mui/icons-material/PersonOff'
import RuleIcon from '@mui/icons-material/Rule'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import { Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import PropTypes from 'prop-types'

const cards = [
  { key: 'total', label: 'Total estudiantes', icon: GroupsIcon, color: '#0B4F8A' },
  { key: 'NV', label: 'Total NV', icon: ManageSearchIcon, color: '#607D8B' },
  { key: 'NC', label: 'Total NC', icon: PersonOffIcon, color: '#B45309' },
  { key: 'NO', label: 'Total NO', icon: RuleIcon, color: '#4B5563' },
  { key: 'SI', label: 'Total SI', icon: AssignmentTurnedInIcon, color: '#2E7D32' },
  { key: 'CG', label: 'Total CG', icon: WarningAmberIcon, color: '#C62828' },
]

/**
 * Componente encargado de mostrar tarjetas resumen.
 * Objetivo: presentar indicadores dinamicos por estado de auditoria.
 * Props: recibe summary con totales calculados.
 * Funcionalidad: renderiza Cards de Material UI en una grilla responsive.
 */
function DashboardCards({ summary }) {
  return (
    <Grid container spacing={2}>
      {cards.map(({ key, label, icon: Icon, color }) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={key}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Icon sx={{ color }} />
                <Typography variant="body2" color="text.secondary">
                  {label}
                </Typography>
              </Stack>
              <Typography variant="h4" sx={{ color, mt: 1 }}>
                {summary[key]}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

DashboardCards.propTypes = {
  summary: PropTypes.shape({
    total: PropTypes.number.isRequired,
    NV: PropTypes.number.isRequired,
    NC: PropTypes.number.isRequired,
    NO: PropTypes.number.isRequired,
    SI: PropTypes.number.isRequired,
    CG: PropTypes.number.isRequired,
  }).isRequired,
}

export default DashboardCards
