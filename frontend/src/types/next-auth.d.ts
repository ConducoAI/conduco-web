import NextAuth, { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      jwtToken?: string;
      organizationId?: number;
    } & DefaultSession['user'];
  }

  interface User {
    role: string;
    jwtToken?: string;
    organizationId?: number;
  }

  interface JWT {
    role: string;
    jwtToken?: string;
    organizationId?: number;
  }
}
