import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        // Add your authentication logic here
        try {
          if (!credentials?.email || !credentials?.password) {
            return null;
          }

          // Call orchestrator API for authentication
          const response = await fetch(`${process.env.NEXT_PUBLIC_ORCHESTRATOR_URL || 'http://localhost:8001'}/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password
            })
          });

          if (!response.ok) {
            console.log('Backend auth failed:', response.status);
            return null;
          }

          const authResult = await response.json();
          
          console.log('Auth response from orchestrator:', authResult);
          
          if (!authResult.success || !authResult.jwt_token) {
            console.log('Authentication failed:', authResult.message);
            return null;
          }
          
          // Decode JWT token to get user information
          const token = authResult.jwt_token;
          console.log('JWT token received:', token);
          
          const parts = token.split('.');
          if (parts.length !== 3) {
            console.error('Invalid JWT token format');
            return null;
          }
          
          try {
            const payloadData = JSON.parse(atob(parts[1] + '=='));
            console.log('User data from JWT:', payloadData);
            
            // Get user info from the token
            const emailParts = credentials.email.split('@');
            const name = emailParts[0].replace('.', ' ').replace(/[_-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            
            const userObject = {
              id: payloadData.user_id.toString(),
              email: credentials.email,
              name: name,
              role: payloadData.user_role,
              jwtToken: token, // Store JWT token
              organizationId: payloadData.org_id
            };
            
            console.log('User object being returned:', userObject);
            return userObject;
            
          } catch (error) {
            console.error('Error decoding JWT token:', error);
            return null;
          }
        } catch (error) {
          console.error('Authentication error:', error);
          return null;
        }
      }
    })
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user }) {
      console.log('JWT callback - token:', token);
      console.log('JWT callback - user:', user);
      
      if (user) {
        token.role = user.role;
        token.jwtToken = user.jwtToken;
        token.organizationId = user.organizationId;
        console.log('JWT callback - updated token with user data:', token);
      }
      return token;
    },
    async session({ session, token }) {
      console.log('Session callback - token:', token);
      console.log('Session callback - session before:', session);
      
      if (token) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
        session.user.jwtToken = token.jwtToken as string;
        session.user.organizationId = token.organizationId as number;
        console.log('Session callback - updated session:', session);
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
