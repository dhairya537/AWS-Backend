export interface ErrorStatus extends Error {
  statusCode?: number;
}

export interface CreateUser {
  name: string;
  username: string;
  password: string;
  email: string;
  city: string;
  country: string;
  age: number;
  isActive: boolean;
}

export interface UpdateUser {
  name: string;
  username: string;
  email: string;
  city: string;
  country: string;
  age: number;
  isActive: boolean;
}
