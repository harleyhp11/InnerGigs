import { User, Gig, Application, UserStats, CompletedGig } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Luis Ramírez',
    email: 'luis.ramirez@company.com',
    area: 'Operaciones',
    position: 'Analista de Operaciones',
    level: 'Junior',
    skills: ['Excel', 'Power BI', 'Análisis de datos', 'SQL', 'Gestión de proyectos'],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luis',
    isLeader: false,
  },
  {
    id: '2',
    name: 'Ana Torres',
    email: 'ana.torres@company.com',
    area: 'Finanzas',
    position: 'Jefe de Finanzas',
    level: 'Jefe',
    skills: ['Finanzas', 'Presupuestos', 'Análisis financiero', 'Excel', 'Power BI', 'Liderazgo'],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
    isLeader: true,
  },
];

export const mockGigs: Gig[] = [
  {
    id: '1',
    title: 'Optimización de Dashboard de Ventas',
    description: 'Necesitamos mejorar nuestro dashboard de ventas actual para incluir métricas en tiempo real y visualizaciones más intuitivas. El proyecto incluye análisis de datos históricos y diseño de nuevos KPIs.',
    area: 'Tecnología',
    department: 'Data Analytics',
    leader: {
      name: 'Carlos Mendoza',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
    },
    duration: '6 semanas',
    modality: 'Híbrido',
    requiredSkills: ['Power BI', 'SQL', 'Análisis de datos', 'Excel'],
    level: 'Junior',
    objectives: [
      'Crear dashboard interactivo con métricas de ventas',
      'Implementar visualizaciones en tiempo real',
      'Documentar proceso de actualización de datos',
    ],
    deliverables: [
      'Dashboard funcional en Power BI',
      'Documentación técnica completa',
      'Presentación de resultados al equipo comercial',
    ],
    benefits: [
      'Aprenderás herramientas de visualización avanzadas',
      'Colaborarás con el equipo comercial',
      'Certificación interna en Power BI',
    ],
    isNew: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Análisis de Eficiencia Operativa',
    description: 'Proyecto para identificar cuellos de botella en nuestros procesos operativos actuales y proponer mejoras basadas en datos. Incluye entrevistas con stakeholders y análisis cuantitativo.',
    area: 'Operaciones',
    department: 'Mejora Continua',
    leader: {
      name: 'María González',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
    },
    duration: '4 semanas',
    modality: 'Presencial',
    requiredSkills: ['Análisis de datos', 'Excel', 'Gestión de proyectos'],
    level: 'Junior',
    objectives: [
      'Mapear procesos operativos actuales',
      'Identificar oportunidades de mejora',
      'Proponer plan de implementación',
    ],
    deliverables: [
      'Informe de análisis de procesos',
      'Presentación ejecutiva con recomendaciones',
      'Plan de acción priorizado',
    ],
    benefits: [
      'Experiencia en mejora de procesos',
      'Networking con líderes de operaciones',
      'Visibilidad con la gerencia',
    ],
    isNew: false,
    createdAt: '2024-01-10',
  },
  {
    id: '3',
    title: 'Campaña de Marketing Digital Q2',
    description: 'Desarrollo y ejecución de campaña digital para el segundo trimestre. Incluye estrategia de contenido, gestión de redes sociales y análisis de métricas de engagement.',
    area: 'Marketing',
    department: 'Marketing Digital',
    leader: {
      name: 'Roberto Silva',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto',
    },
    duration: '8 semanas',
    modality: 'Remoto',
    requiredSkills: ['Marketing digital', 'Redes sociales', 'Copywriting', 'Análisis de datos'],
    level: 'Semi-Senior',
    objectives: [
      'Desarrollar estrategia de contenido para Q2',
      'Crear calendario editorial',
      'Ejecutar y monitorear campañas',
    ],
    deliverables: [
      'Plan de contenido trimestral',
      'Piezas creativas para redes sociales',
      'Reporte de resultados y aprendizajes',
    ],
    benefits: [
      'Experiencia en marketing digital',
      'Portfolio de campañas reales',
      'Certificación en Google Ads',
    ],
    isNew: true,
    createdAt: '2024-01-18',
  },
  {
    id: '4',
    title: 'Automatización de Reportes Financieros',
    description: 'Implementar automatización de reportes mensuales de finanzas usando Python y Excel. Reducir tiempo de generación de reportes de 2 días a 2 horas.',
    area: 'Finanzas',
    department: 'Contabilidad',
    leader: {
      name: 'Ana Torres',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
    },
    duration: '3 semanas',
    modality: 'Híbrido',
    requiredSkills: ['Excel', 'Python', 'Análisis de datos', 'SQL'],
    level: 'Semi-Senior',
    objectives: [
      'Automatizar extracción de datos financieros',
      'Crear templates de reportes dinámicos',
      'Capacitar al equipo en el nuevo proceso',
    ],
    deliverables: [
      'Scripts de automatización en Python',
      'Templates de Excel automatizados',
      'Manual de usuario y capacitación',
    ],
    benefits: [
      'Aprenderás automatización con Python',
      'Impacto directo en eficiencia del área',
      'Reconocimiento en comité de innovación',
    ],
    isNew: false,
    createdAt: '2024-01-08',
  },
  {
    id: '5',
    title: 'Rediseño de Experiencia de Usuario',
    description: 'Mejorar la experiencia de usuario de nuestra plataforma interna. Incluye investigación con usuarios, diseño de prototipos y pruebas de usabilidad.',
    area: 'Tecnología',
    department: 'UX/UI',
    leader: {
      name: 'Laura Martínez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Laura',
    },
    duration: '10 semanas',
    modality: 'Híbrido',
    requiredSkills: ['UX/UI', 'Figma', 'Investigación de usuarios', 'Prototipado'],
    level: 'Senior',
    objectives: [
      'Realizar investigación con usuarios',
      'Diseñar nuevos flujos de usuario',
      'Crear prototipos de alta fidelidad',
    ],
    deliverables: [
      'Reporte de investigación de usuarios',
      'Prototipos interactivos en Figma',
      'Guía de implementación para desarrollo',
    ],
    benefits: [
      'Liderarás proyecto de alto impacto',
      'Colaboración con múltiples áreas',
      'Certificación en UX Research',
    ],
    isNew: true,
    createdAt: '2024-01-20',
  },
  {
    id: '6',
    title: 'Estrategia de Retención de Talento',
    description: 'Desarrollar estrategia integral para mejorar retención de empleados. Incluye análisis de datos de RRHH, entrevistas y propuesta de iniciativas.',
    area: 'Recursos Humanos',
    department: 'Desarrollo Organizacional',
    leader: {
      name: 'Patricia Ruiz',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Patricia',
    },
    duration: '6 semanas',
    modality: 'Presencial',
    requiredSkills: ['RRHH', 'Análisis de datos', 'Gestión del cambio', 'Comunicación'],
    level: 'Senior',
    objectives: [
      'Analizar datos de rotación y satisfacción',
      'Identificar factores críticos de retención',
      'Diseñar programa de retención',
    ],
    deliverables: [
      'Análisis de datos de RRHH',
      'Propuesta de programa de retención',
      'Plan de comunicación e implementación',
    ],
    benefits: [
      'Impacto estratégico en la organización',
      'Networking con liderazgo senior',
      'Experiencia en gestión del cambio',
    ],
    isNew: false,
    createdAt: '2024-01-05',
  },
  {
    id: '7',
    title: 'Implementación de CRM',
    description: 'Apoyar en la implementación del nuevo sistema CRM para el equipo comercial. Incluye configuración, migración de datos y capacitación.',
    area: 'Tecnología',
    department: 'Sistemas',
    leader: {
      name: 'Diego Vargas',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diego',
    },
    duration: '12 semanas',
    modality: 'Híbrido',
    requiredSkills: ['CRM', 'Gestión de proyectos', 'Capacitación', 'SQL'],
    level: 'Semi-Senior',
    objectives: [
      'Configurar módulos del CRM',
      'Migrar datos del sistema anterior',
      'Capacitar a usuarios finales',
    ],
    deliverables: [
      'CRM configurado y operativo',
      'Datos migrados y validados',
      'Material de capacitación y soporte',
    ],
    benefits: [
      'Experiencia en implementación de sistemas',
      'Certificación en Salesforce',
      'Colaboración con área comercial',
    ],
    isNew: true,
    createdAt: '2024-01-22',
  },
  {
    id: '8',
    title: 'Análisis de Competencia',
    description: 'Realizar análisis competitivo del mercado para identificar oportunidades de diferenciación. Incluye investigación de mercado y benchmarking.',
    area: 'Marketing',
    department: 'Inteligencia de Mercado',
    leader: {
      name: 'Sofía Campos',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
    },
    duration: '5 semanas',
    modality: 'Remoto',
    requiredSkills: ['Investigación de mercado', 'Análisis de datos', 'Excel', 'Presentaciones'],
    level: 'Junior',
    objectives: [
      'Mapear competidores principales',
      'Analizar estrategias y posicionamiento',
      'Identificar oportunidades de diferenciación',
    ],
    deliverables: [
      'Matriz de análisis competitivo',
      'Reporte de hallazgos y recomendaciones',
      'Presentación ejecutiva',
    ],
    benefits: [
      'Visión estratégica del negocio',
      'Desarrollo de habilidades analíticas',
      'Exposición con dirección comercial',
    ],
    isNew: false,
    createdAt: '2024-01-12',
  },
];

export const mockApplications: Application[] = [
  {
    id: '1',
    gigId: '2',
    userId: '1',
    message: 'Me interesa mucho este proyecto porque tengo experiencia en análisis de procesos y me gustaría contribuir a mejorar la eficiencia operativa.',
    status: 'En revisión',
    appliedAt: '2024-01-16',
  },
];

export const mockUserStats: UserStats = {
  gigsInProgress: 2,
  gigsCompleted: 5,
  areasCollaborated: 3,
  averageFeedback: 4.7,
};

export const mockCompletedGigs: CompletedGig[] = [
  {
    gigId: 'c1',
    gigTitle: 'Migración de Base de Datos',
    area: 'Tecnología',
    completedAt: '2023-12-15',
    feedback: 4.8,
  },
  {
    gigId: 'c2',
    gigTitle: 'Análisis de Satisfacción del Cliente',
    area: 'Marketing',
    completedAt: '2023-11-20',
    feedback: 4.5,
  },
  {
    gigId: 'c3',
    gigTitle: 'Optimización de Inventario',
    area: 'Operaciones',
    completedAt: '2023-10-10',
    feedback: 4.9,
  },
  {
    gigId: 'c4',
    gigTitle: 'Capacitación en Excel Avanzado',
    area: 'Finanzas',
    completedAt: '2023-09-05',
    feedback: 4.6,
  },
  {
    gigId: 'c5',
    gigTitle: 'Rediseño de Proceso de Onboarding',
    area: 'Recursos Humanos',
    completedAt: '2023-08-18',
    feedback: 4.8,
  },
];

export const calculateMatchPercentage = (userSkills: string[], requiredSkills: string[]): number => {
  const matchingSkills = userSkills.filter(skill => 
    requiredSkills.some(req => req.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(req.toLowerCase()))
  );
  return Math.round((matchingSkills.length / requiredSkills.length) * 100);
};

export const getMatchingSkills = (userSkills: string[], requiredSkills: string[]): string[] => {
  return userSkills.filter(skill => 
    requiredSkills.some(req => req.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(req.toLowerCase()))
  );
};
