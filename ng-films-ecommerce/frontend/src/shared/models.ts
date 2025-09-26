export interface Movie {
  id?: number;
  title: string;
  description: string;
  price: number;
  stock: number;
  imageUrl?: string | null;
  createdAt?: string;
}

export type Role = 'admin' | 'user';

export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role: Role;
}
