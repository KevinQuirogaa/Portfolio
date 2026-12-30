import angular from '@/assets/logos/angular.svg'
import csharp from '@/assets/logos/csharp.svg'
import css from '@/assets/logos/css.svg'
import dotnetCore from '@/assets/logos/dotnetCore.svg'
import go from '@/assets/logos/go.svg'
import html from '@/assets/logos/html.svg'
import javascript from '@/assets/logos/javascript.svg'
import laravel from '@/assets/logos/laravel.svg'
import mysql from '@/assets/logos/mysql.svg'
import oracle from '@/assets/logos/oracle.svg'
import php from '@/assets/logos/php.svg'
import postgresql from '@/assets/logos/postgresql.svg'
import sqlServer from '@/assets/logos/sqlServer.svg'
import tailwindcss from '@/assets/logos/tailwindcss.svg'
import vue from '@/assets/logos/vue.svg'

export const DEFAULT_FILTER = 'backend'

export const skillFilters = [
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'framework', label: 'Frameworks' },
  { id: 'database', label: 'Bases de datos' },
  { id: 'practice', label: 'Prácticas' },
]

// `group` is the id of the filter that shows the skill.
// Use `logo` for a brand image or `icon` for a name from icons.js.
export const skills = [
  { name: 'Go', label: 'Lenguaje', group: 'backend', logo: go },
  { name: 'C#', label: 'Lenguaje', group: 'backend', logo: csharp },
  { name: 'PHP', label: 'Lenguaje', group: 'backend', logo: php },
  { name: 'ASP.NET Core', label: 'Framework backend', group: 'framework', logo: dotnetCore },
  { name: 'Laravel', label: 'Framework backend', group: 'framework', logo: laravel },
  { name: 'HTML', label: 'Estructura', group: 'frontend', logo: html },
  { name: 'CSS', label: 'Estilos', group: 'frontend', logo: css },
  { name: 'JavaScript', label: 'Lenguaje', group: 'frontend', logo: javascript },
  { name: 'Angular', label: 'Framework frontend', group: 'framework', logo: angular },
  { name: 'Vue JS', label: 'Framework frontend', group: 'framework', logo: vue },
  { name: 'Tailwind CSS', label: 'Framework CSS', group: 'framework', logo: tailwindcss },
  { name: 'PostgreSQL', label: 'Base de datos', group: 'database', logo: postgresql },
  { name: 'Oracle', label: 'Base de datos', group: 'database', logo: oracle },
  { name: 'SQL Server', label: 'Base de datos', group: 'database', logo: sqlServer },
  { name: 'MySQL', label: 'Base de datos', group: 'database', logo: mysql },
  { name: 'API REST', label: 'Servicios', group: 'practice', icon: 'api' },
  { name: 'Clean Architecture', label: 'Arquitectura', group: 'practice', icon: 'architecture' },
  { name: 'Principios SOLID', label: 'Diseño', group: 'practice', icon: 'principles' },
  { name: 'Arquitectura N Capas', label: 'Arquitectura', group: 'practice', icon: 'layers' },
  { name: 'MVC', label: 'Patrón', group: 'practice', icon: 'pattern' },
  { name: 'ETL', label: 'Datos', group: 'practice', icon: 'dataFlow' },
  { name: 'Pruebas unitarias', label: 'Calidad', group: 'practice', icon: 'testing' },
  { name: 'Scrum', label: 'Metodología', group: 'practice', icon: 'agile' },
]

// Logos floating above the laptop in the hero.
export const featuredLogos = ['Go', 'PostgreSQL', 'C#', 'Laravel'].map((name) =>
  skills.find((skill) => skill.name === name)
)
