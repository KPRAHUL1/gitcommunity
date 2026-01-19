import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      githubId?: string;
      login?: string;
    };
  }

  interface JWT {
    accessToken?: string;
    githubId?: string;
    login?: string;
  }
}