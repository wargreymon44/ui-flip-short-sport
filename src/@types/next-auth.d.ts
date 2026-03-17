import { Role } from '@/lib/api/user/user.type';
import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    firstName?: sting;
    lastName?: string;
    accessToken?: string;
    role?: Role;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    firstName?: sting;
    lastName?: string;
    accessToken?: string;
    role?: Role;
  }
}
