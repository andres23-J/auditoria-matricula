# Sistema Auditoría a la Matrícula

Aplicación web desarrollada con React, Vite y Material UI para apoyar procesos de auditoría de matrícula estudiantil en instituciones educativas.

## Características

- Dashboard principal con fecha actual y total de estudiantes.
- Indicadores dinámicos por estado de auditoría.
- Filtros por nombre, documento, grado y grupo.
- Tabla responsive para consulta de estudiantes.
- Cambio de estado con diálogo de confirmación.
- Edicion de observaciones con notificaciones.
- Servicio simulado con Promises.
- Hook personalizado para gestionar estudiantes.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

## Construcción

```bash
npm run build
```

## Versionamiento

```bash
git init
git add .
git commit -m "Creación inicial del sistema Auditoría a la Matrícula"
```

## Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── Header.jsx
│   ├── DashboardCards.jsx
│   ├── StudentFilters.jsx
│   ├── StudentTable.jsx
│   ├── ConfirmDialog.jsx
│   └── Notification.jsx
├── pages/
│   └── Dashboard.jsx
├── services/
│   └── studentService.js
├── data/
│   └── students.js
├── hooks/
│   └── useStudents.js
├── App.jsx
├── main.jsx
└── theme.js
```
