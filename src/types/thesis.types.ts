
export interface Thesis {
  id: string;
  title: string;
  description: string;
  cycle: string;
  advisorId?: string;
  advisorName?: string;
  status: 'pending' | 'in_progress' | 'completed';
  currentPhase: number;
  totalPhases: number;
  createdAt: string;
  updatedAt: string;
}

export interface ThesisPhase {
  id: number;
  name: string;
  description: string;
  dueDate: string;
  documents: ThesisDocument[];
  status: 'pending' | 'in_progress' | 'completed';
  isActive: boolean;
}

export interface ThesisDocument {
  id: string;
  name: string;
  fileName: string;
  phase: number;
  status: 'pending' | 'approved' | 'rejected' | 'revision';
  uploadDate: string;
  url: string;
  size: number;
  type: string;
  comments?: string;
}

export interface Advisor {
  id: string;
  name: string;
  email: string;
  specialization: string;
  currentStudents: number;
  maxStudents: number;
  available: boolean;
}

export interface GuideTemplate {
  id: string;
  name: string;
  description: string;
  phase: number;
  fileName: string;
  size: string;
  rating: number;
  downloads: number;
  url: string;
}