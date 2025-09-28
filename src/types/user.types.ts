export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'advisor' | 'admin';
  profileCompleted: boolean;
  studentCode?: string;
  career?: string;
  cycle?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentProfile {
  studentCode: string;
  fullName: string;
  career: string;
  cycle: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}
