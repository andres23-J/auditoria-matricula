import { useEffect, useMemo, useState } from 'react'
import {
  getStudents,
  updateObservation,
  updateStudentStatus,
} from '../services/studentService.js'

/**
 * Hook personalizado para administrar estudiantes.
 * Objetivo: centralizar consulta, indicadores y actualizaciones.
 * Props: no recibe propiedades.
 * Funcionalidad: carga estudiantes, filtra datos y actualiza estado u observacion.
 */
export const useStudents = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    nombre: '',
    documento: '',
    grado: '',
    grupo: '',
  })

  useEffect(() => {
    const loadStudents = async () => {
      const data = await getStudents()
      setStudents(data)
      setLoading(false)
    }

    loadStudents()
  }, [])

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.nombre
        .toLowerCase()
        .includes(filters.nombre.toLowerCase())
      const matchesDocument = student.documento.includes(filters.documento)
      const matchesGrade = filters.grado ? student.grado === filters.grado : true
      const matchesGroup = filters.grupo ? student.grupo === filters.grupo : true

      return matchesName && matchesDocument && matchesGrade && matchesGroup
    })
  }, [filters, students])

  const summary = useMemo(() => {
    return students.reduce(
      (accumulator, student) => {
        accumulator.total += 1
        accumulator[student.estadoAuditoria] += 1
        return accumulator
      },
      { total: 0, NV: 0, NC: 0, NO: 0, SI: 0, CG: 0 },
    )
  }, [students])

  const grades = useMemo(
    () => [...new Set(students.map((student) => student.grado))].sort(),
    [students],
  )

  const groups = useMemo(
    () => [...new Set(students.map((student) => student.grupo))].sort(),
    [students],
  )

  const updateFilter = (name, value) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }))
  }

  const changeStudentStatus = async (studentId, estadoAuditoria) => {
    const response = await updateStudentStatus(studentId, estadoAuditoria)

    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === response.studentId
          ? { ...student, estadoAuditoria: response.estadoAuditoria }
          : student,
      ),
    )
  }

  const changeObservation = async (studentId, observacion) => {
    const response = await updateObservation(studentId, observacion)

    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === response.studentId
          ? { ...student, observacion: response.observacion }
          : student,
      ),
    )
  }

  return {
    students,
    filteredStudents,
    loading,
    filters,
    summary,
    grades,
    groups,
    updateFilter,
    changeStudentStatus,
    changeObservation,
  }
}
