export interface User {
  id: string;
  name: string;
  email: string;
  area: string;
  position: string;
  level: 'Junior' | 'Semi-Senior' | 'Senior' | 'Jefe';
  skills: string[];
  avatar?: string;
  isLeader?: boolean;
}

export interface Gig {
  id: string;
  title: string;
  description: string;
  area: string;
  department: string;
  leader: {
    name: string;
    avatar?: string;
  };
  duration: string;
  modality: 'Remoto' | 'Presencial' | 'Híbrido';
  requiredSkills: string[];
  level: 'Junior' | 'Semi-Senior' | 'Senior';
  objectives: string[];
  deliverables: string[];
  benefits: string[];
  isNew?: boolean;
  createdAt: string;
}

export interface Application {
  id: string;
  gigId: string;
  userId: string;
  message: string;
  status: 'En revisión' | 'Aceptado' | 'No seleccionado';
  appliedAt: string;
  gig?: Gig;
}

export interface UserStats {
  gigsInProgress: number;
  gigsCompleted: number;
  areasCollaborated: number;
  averageFeedback: number;
}

export interface CompletedGig {
  gigId: string;
  gigTitle: string;
  area: string;
  completedAt: string;
  feedback: number;
}
