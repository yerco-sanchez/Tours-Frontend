export interface RegisterUserDto {
  userName: string;
  email: string;
  password: string;
  firstNames: string;
  paternalLastName?: string;
  maternalLastName: string;
  dateOfBirth?: string;
  gender?: string;
}

export interface UserCreatedDto {
  userName: string;
  email: string;
  firstNames: string;
  paternalLastName?: string;
  maternalLastName: string;
  role: string;
}

export interface UserDto {
  id: string;
  userName: string;
  role: string;
  email: string;
  fullName: string;
  isActive: boolean;
}

export interface SetRoleDto {
  userId: string;
  newRole: string;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface UserActionResponse {
  message: string;
  success: boolean;
}

