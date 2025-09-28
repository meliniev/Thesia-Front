export interface User {
  id: string;
  code: string;
  fullName: string;
  career: string;
  cycle: string;
  email: string;
}

export interface UserProfile extends User {
  avatar?: string;
  role: 'student' | 'advisor';
}