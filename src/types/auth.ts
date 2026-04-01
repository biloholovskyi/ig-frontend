export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
}

export interface LoginResponse {
  data: {
    access_token: string;
    refresh_token: string;
    expires_in: number; 
  }
}

export interface RegisterResponse {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export interface RefreshResponse {
  data: {
    access_token: string;
    refresh_token: string;
    expires_in: number;
  }
}
