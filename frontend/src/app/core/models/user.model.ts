export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro' | 'scale';
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}
