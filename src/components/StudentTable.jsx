import { useEffect, useState } from 'react'
import {
  Box,
  Chip,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import PropTypes from 'prop-types'
import { AUDIT_STATUS_OPTIONS } from '../data/students.js'

const statusColors = {
  NV: 'default',
  NC: 'warning',
  NO: 'info',
  SI: 'success',
  CG: 'error',
}

/**
 * Componente encargado de mostrar la tabla de estudiantes auditados.
 * Objetivo: listar informacion academica y permitir cambios de auditoria.
 * Props: recibe estudiantes, eventos de estado y eventos de observacion.
 * Funcionalidad: usa Table, Select y TextField para consulta y edicion.
 */
function StudentTable({ students, onStatusChange, onObservationChange }) {
  const [observationDrafts, setObservationDrafts] = useState({})

  useEffect(() => {
    const drafts = students.reduce((accumulator, student) => {
      accumulator[student.id] = student.observacion
      return accumulator
    }, {})

    setObservationDrafts(drafts)
  }, [students])

  const handleObservationDraft = (studentId, value) => {
    setObservationDrafts((currentDrafts) => ({
      ...currentDrafts,
      [studentId]: value,
    }))
  }

  const handleObservationBlur = (student) => {
    const nextObservation = observationDrafts[student.id] ?? ''

    if (nextObservation !== student.observacion) {
      onObservationChange(student.id, nextObservation)
    }
  }

  return (
    <Paper sx={{ overflow: 'hidden' }}>
      <Box sx={{ px: 2, py: 2 }}>
        <Typography variant="h6">Estudiantes matriculados</Typography>
        <Typography variant="body2" color="text.secondary">
          {students.length} registros encontrados
        </Typography>
      </Box>
      <TableContainer>
        <Table sx={{ minWidth: 980 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.light' }}>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Documento</TableCell>
              <TableCell>Grado</TableCell>
              <TableCell>Grupo</TableCell>
              <TableCell>Estado Auditoría</TableCell>
              <TableCell>Observación</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student) => (
              <TableRow hover key={student.id}>
                <TableCell>{student.id}</TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {student.nombre}
                  </Typography>
                </TableCell>
                <TableCell>{student.documento}</TableCell>
                <TableCell>{student.grado}</TableCell>
                <TableCell>{student.grupo}</TableCell>
                <TableCell>
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: 1 }}>
                    <Chip
                      label={student.estadoAuditoria}
                      color={statusColors[student.estadoAuditoria]}
                      size="small"
                    />
                    <Select
                      size="small"
                      value={student.estadoAuditoria}
                      onChange={(event) => onStatusChange(student, event.target.value)}
                      sx={{ minWidth: 150 }}
                    >
                      {AUDIT_STATUS_OPTIONS.map((status) => (
                        <MenuItem key={status.value} value={status.value}>
                          {status.value} - {status.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                </TableCell>
                <TableCell>
                  <TextField
                    fullWidth
                    multiline
                    minRows={1}
                    maxRows={3}
                    size="small"
                    value={observationDrafts[student.id] ?? ''}
                    placeholder="Registrar observación"
                    onBlur={() => handleObservationBlur(student)}
                    onChange={(event) =>
                      handleObservationDraft(student.id, event.target.value)
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
            {students.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  No se encontraron estudiantes con los filtros seleccionados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

StudentTable.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
      documento: PropTypes.string.isRequired,
      grado: PropTypes.string.isRequired,
      grupo: PropTypes.string.isRequired,
      estadoAuditoria: PropTypes.string.isRequired,
      observacion: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onStatusChange: PropTypes.func.isRequired,
  onObservationChange: PropTypes.func.isRequired,
}

export default StudentTable
