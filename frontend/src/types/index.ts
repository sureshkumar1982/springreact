export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
  role: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  fullName: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
}

export interface TaskPayload {
  title: string;
  description?: string;
  completed?: boolean;
}
