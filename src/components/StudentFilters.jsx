import FilterAltIcon from '@mui/icons-material/FilterAlt'
import {
  Box,
  Grid,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material'
import PropTypes from 'prop-types'

/**
 * Componente encargado de mostrar filtros de busqueda.
 * Objetivo: permitir ubicar estudiantes por nombre, documento, grado y grupo.
 * Props: recibe filtros, grados, grupos y función onFilterChange.
 * Funcionalidad: actualiza el estado de filtros desde campos Material UI.
 */
function StudentFilters({ filters, grades, groups, onFilterChange }) {
  const handleChange = (event) => {
    onFilterChange(event.target.name, event.target.value)
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Box sx={{ alignItems: 'center', display: 'flex', gap: 1, mb: 2 }}>
        <FilterAltIcon color="primary" />
        <Typography variant="h6">Filtros de consulta</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <TextField
            fullWidth
            label="Nombre"
            name="nombre"
            value={filters.nombre}
            onChange={handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <TextField
            fullWidth
            label="Documento"
            name="documento"
            value={filters.documento}
            onChange={handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Select
            displayEmpty
            fullWidth
            name="grado"
            value={filters.grado}
            onChange={handleChange}
          >
            <MenuItem value="">Todos los grados</MenuItem>
            {grades.map((grade) => (
              <MenuItem key={grade} value={grade}>
                Grado {grade}
              </MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Select
            displayEmpty
            fullWidth
            name="grupo"
            value={filters.grupo}
            onChange={handleChange}
          >
            <MenuItem value="">Todos los grupos</MenuItem>
            {groups.map((group) => (
              <MenuItem key={group} value={group}>
                Grupo {group}
              </MenuItem>
            ))}
          </Select>
        </Grid>
      </Grid>
    </Paper>
  )
}

StudentFilters.propTypes = {
  filters: PropTypes.shape({
    nombre: PropTypes.string.isRequired,
    documento: PropTypes.string.isRequired,
    grado: PropTypes.string.isRequired,
    grupo: PropTypes.string.isRequired,
  }).isRequired,
  grades: PropTypes.arrayOf(PropTypes.string).isRequired,
  groups: PropTypes.arrayOf(PropTypes.string).isRequired,
  onFilterChange: PropTypes.func.isRequired,
}

export default StudentFilters
