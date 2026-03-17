export type Role = 'Admin' | 'User';

export type User = {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};
