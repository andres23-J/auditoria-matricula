import { useMemo, useState } from 'react'
import {
  Box,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import DashboardCards from '../components/DashboardCards.jsx'
import Header from '../components/Header.jsx'
import Notification from '../components/Notification.jsx'
import StudentFilters from '../components/StudentFilters.jsx'
import StudentTable from '../components/StudentTable.jsx'
import { AUDIT_STATUS_OPTIONS } from '../data/students.js'
import { useStudents } from '../hooks/useStudents.js'

/**
 * Pagina principal del sistema de auditoria.
 * Objetivo: integrar encabezado, indicadores, filtros, tabla y notificaciones.
 * Props: no recibe propiedades.
 * Funcionalidad: coordina acciones de auditoria usando el hook useStudents.
 */
function Dashboard() {
  const {
    filteredStudents,
    loading,
    filters,
    summary,
    grades,
    groups,
    updateFilter,
    changeStudentStatus,
    changeObservation,
  } = useStudents()

  const [pendingStatus, setPendingStatus] = useState(null)
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    severity: 'success',
  })

  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat('es-CO', {
        dateStyle: 'full',
      }).format(new Date()),
    [],
  )

  const showNotification = (message) => {
    setNotification({
      open: true,
      message,
      severity: 'success',
    })
  }

  const handleStatusChange = (student, nextStatus) => {
    if (student.estadoAuditoria === nextStatus) return
    setPendingStatus({ student, nextStatus })
  }

  const handleConfirmStatus = async () => {
    await changeStudentStatus(pendingStatus.student.id, pendingStatus.nextStatus)
    setPendingStatus(null)
    showNotification('Estado actualizado correctamente')
  }

  const handleObservationChange = async (studentId, observation) => {
    await changeObservation(studentId, observation)
    showNotification('Observacion actualizada correctamente')
  }

  const nextStatusLabel = AUDIT_STATUS_OPTIONS.find(
    (status) => status.value === pendingStatus?.nextStatus,
  )?.label

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Header currentDate={currentDate} />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Paper sx={{ p: { xs: 2, md: 3 } }}>
            <Typography variant="h4" gutterBottom>
              Sistema Auditoría a la Matrícula
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 880 }}>
              Aplicación para apoyar la verificación de información de estudiantes
              matriculados, organizada por grados, grupos académicos y estados de
              auditoría.
            </Typography>
            <Typography sx={{ mt: 2 }} variant="body2" color="text.secondary">
              Fecha actual: {currentDate}
            </Typography>
            <Typography sx={{ mt: 0.5 }} variant="body2" color="text.secondary">
              Total estudiantes: {summary.total}
            </Typography>
          </Paper>

          <DashboardCards summary={summary} />

          <StudentFilters
            filters={filters}
            grades={grades}
            groups={groups}
            onFilterChange={updateFilter}
          />

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <StudentTable
              students={filteredStudents}
              onStatusChange={handleStatusChange}
              onObservationChange={handleObservationChange}
            />
          )}
        </Stack>
      </Container>

      <ConfirmDialog
        open={Boolean(pendingStatus)}
        title="Confirmar cambio de estado"
        message={`Desea actualizar el estado de ${
          pendingStatus?.student.nombre ?? ''
        } a ${pendingStatus?.nextStatus ?? ''} - ${nextStatusLabel ?? ''}?`}
        onCancel={() => setPendingStatus(null)}
        onConfirm={handleConfirmStatus}
      />

      <Notification
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={() => setNotification((current) => ({ ...current, open: false }))}
      />
    </Box>
  )
}

export default Dashboard
