export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface AdminState {
  users: User[];
  loading: boolean;
  error: string | null;
}