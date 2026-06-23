import { students } from '../data/students.js'

const API_DELAY = 300

const simulateApiResponse = (data) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(data), API_DELAY)
  })

/**
 * Servicio simulado para consultar estudiantes.
 * Objetivo: representar una llamada a una API externa.
 * Props: no recibe propiedades.
 * Funcionalidad: retorna la lista inicial de estudiantes.
 */
export const getStudents = () => simulateApiResponse([...students])

/**
 * Servicio simulado para actualizar el estado de auditoria.
 * Objetivo: representar el guardado del estado de un estudiante.
 * Props: recibe el id del estudiante y el nuevo estado.
 * Funcionalidad: retorna los datos necesarios para actualizar la interfaz.
 */
export const updateStudentStatus = (studentId, estadoAuditoria) =>
  simulateApiResponse({ studentId, estadoAuditoria })

/**
 * Servicio simulado para actualizar observaciones.
 * Objetivo: representar el guardado de observaciones de auditoria.
 * Props: recibe el id del estudiante y el texto de observacion.
 * Funcionalidad: retorna los datos necesarios para actualizar la interfaz.
 */
export const updateObservation = (studentId, observacion) =>
  simulateApiResponse({ studentId, observacion })
