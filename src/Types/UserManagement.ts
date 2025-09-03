export interface UserDto {
  id: string;
  userName: string;
  email: string;
  fullName: string;
  role: string;
  isActive: boolean;
}

export interface SetRoleDto {
  userId: string;
  newRole: string;
}

export interface ResetPasswordResponse {
  message: string;
  success: boolean;
}

export interface UserActionResponse {
  message: string;
  success: boolean;
}