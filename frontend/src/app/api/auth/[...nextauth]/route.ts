import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import AppleProvider from "next-auth/providers/apple";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "mock-google-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "mock-google-secret",
    }),
    AppleProvider({
      clientId: process.env.APPLE_ID || "mock-apple-id",
      clientSecret: process.env.APPLE_SECRET || "mock-apple-secret",
    }),
    CredentialsProvider({
      name: "Email (Демо)",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "business@cityhub.kz" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email) return null;
        
        try {
          // В реальном проекте здесь будет запрос на NestJS сервер POST /auth/login
          // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, { ... })
          
          // Для MVP заглушка
          if (credentials.email === "business@cityhub.kz") {
            return { id: "1", name: "Бизнес Владелец", email: "business@cityhub.kz", role: "BUSINESS" };
          }
          if (credentials.email === "user@cityhub.kz") {
            return { id: "2", name: "Алихан Т.", email: "user@cityhub.kz", role: "USER" };
          }
          if (credentials.email === "admin@cityhub.kz") {
            return { id: "3", name: "Главный Администратор", email: "admin@cityhub.kz", role: "ADMIN" };
          }
          return null;
        } catch (e) {
          return null;
        }
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    }
  },
  secret: "cityhub-super-secret-key-2026",
});

export { handler as GET, handler as POST };
