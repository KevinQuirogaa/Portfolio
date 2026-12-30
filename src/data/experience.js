import betowa from '@/assets/logos/betowa.png'
import risaralda from '@/assets/logos/risaralda.png'

// Most recent first. Tasks may use <strong> to highlight key terms.
export const jobs = [
  {
    id: 'betowa2026',
    period: 'Ene 2026 – Dic 2026',
    company: 'Betowa, SENA',
    role: 'Desarrollador Backend',
    logo: betowa,
    tasks: [
      'Desarrollé en Go, con Clean Architecture y SOLID, <strong>10 secciones del perfil del aprendiz</strong>, con validaciones y documentos de soporte.',
      'Implementé el <strong>control de acceso por roles (RBAC)</strong> en los módulos administrativos y el enmascaramiento de datos sensibles.',
      'Construí <strong>procesos ETL</strong> que sincronizan usuarios, inscripciones y pruebas de selección entre PostgreSQL y Oracle.',
      'Desarrollé notificaciones por correo con <strong>arquitectura basada en eventos</strong>.',
      'Escribí pruebas unitarias y de integración, con SonarQube y Bearer en CI/CD.',
    ],
  },
  {
    id: 'betowa2025',
    period: 'Sept 2025 – Dic 2025',
    company: 'Betowa, SENA',
    role: 'Desarrollador Backend',
    logo: betowa,
    tasks: [
      'Desarrollé la inscripción en línea al apoyo de sostenimiento, con <strong>validación en tiempo real</strong> mediante procedimientos almacenados de Oracle.',
      'Creé la API «Ver mis inscripciones», con respuestas según el rol: aprendiz, instructor o administrador.',
      'Agregué <strong>endpoints de salud</strong> (liveness y readiness) para monitorear el servicio de autenticación.',
    ],
  },
  {
    id: 'gobernacion',
    period: 'Jul 2023 – Ene 2024',
    company: 'Gobernación de Risaralda',
    role: 'Desarrollador Frontend (practicante)',
    logo: risaralda,
    tasks: [
      'Maqueté vistas responsivas con HTML, CSS y Tailwind CSS, según la identidad institucional.',
      'Programé la validación de formularios y el contenido dinámico con JavaScript y jQuery.',
      'Apoyé al equipo en ajustes visuales y corrección de errores de interfaz.',
    ],
  },
]
