import biometricLogin from '@/assets/images/biometricLogin.webp'

// Each card shows either an `image` (projects with screens) or a `snippet` (APIs),
// whose rows are { tag, text, status }.
export const projects = [
  {
    id: 'biometricApp',
    name: 'Biometric App',
    description: 'Gestión de estudiantes, instructores y fichas, con asistencia por código QR.',
    icon: 'learning',
    color: '#5b3fd6',
    tags: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    url: 'https://github.com/KevinQuirogaa/BiometricApp',
    image: { src: biometricLogin, alt: 'Pantalla de inicio de sesión de Biometric App' },
  },
  {
    id: 'bankingApiGo',
    name: 'Banking API en Go',
    description: 'Crea transacciones y las consulta por fechas con saldo acumulado.',
    icon: 'card',
    color: '#0a84e8',
    tags: ['Go', 'PostgreSQL', 'API REST'],
    url: 'https://github.com/KevinQuirogaa/BankingAPIGo',
    snippet: [
      { tag: 'POST', text: '/transactions', status: '201' },
      { tag: 'GET', text: '/transactions?from=…&to=…', status: '200' },
    ],
  },
  {
    id: 'documentApi',
    name: 'Document API',
    description: 'Crea, consulta, edita y elimina documentos, con autenticación de usuarios.',
    icon: 'document',
    color: '#d6453f',
    tags: ['PHP', 'Laravel', 'MySQL'],
    url: 'https://github.com/KevinQuirogaa/DocumentAPI',
    snippet: [
      { tag: 'GET', text: '/api/documento', status: '200' },
      { tag: 'POST', text: '/api/documento', status: '200' },
      { tag: 'GET', text: '/api/documento/{id}', status: '200' },
    ],
  },
  {
    id: 'schoolApi',
    name: 'School API en .NET',
    description: 'Crea, consulta, edita y elimina estudiantes, con arquitectura en N capas y Mediator.',
    icon: 'learning',
    color: '#1fa82e',
    tags: ['C#', 'ASP.NET Core', 'SQL Server'],
    url: 'https://github.com/KevinQuirogaa/SchoolAPI',
    snippet: [
      { tag: 'POST', text: '/student', status: '204' },
      { tag: 'GET', text: '/student', status: '200' },
      { tag: 'DELETE', text: '/student/{id}', status: '204' },
    ],
  },
]
