export interface LoginDto {
  userName: string;
  password: string;
}

export interface AuthenticatedUser {
  id: string | null;
  personId: string | null;
  role: string | null;
  email: string | null;
  userName: string | null;
  firstNames: string | null;
  fullName: string | null;
  token: string | null;
}
