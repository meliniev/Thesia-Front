export interface DocumentFile {
  id: string;
  name: string;
  fileName: string;
  size: number;
  type: string;
  uploadDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'revision';
  phase: number;
  url: string;
  comments?: string;
  uploadedBy: string;
  reviewedBy?: string;
  reviewDate?: string;
}

export interface DocumentUpload {
  file: File;
  phase: number;
  description?: string;
}

export interface DocumentHistory {
  avatar?: string;
  role: 'student' | 'advisor';
}