import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import axios from "axios";

class InvalidLoginError extends CredentialsSignin {
  code: string;
  message: string;

  constructor(code: string, message: string) {
    super(message, {});
    this.code = code;
    this.message = message;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  debug: true,
  pages: {
    signIn: "/",
    signOut: "/",
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },

      authorize: async (credentials) => {
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/staff-auth/login`,
            {
              email: credentials?.email,
              password: credentials?.password,
            },
            {
              headers: {
                "x-allowed-origin": "web",
              },
            }
          );

          return { ...response.data.user };
        } catch (error) {
          if (axios.isAxiosError(error)) {
            throw new InvalidLoginError(
              error.response?.data.message,
              "InvalidCredentials"
            );
          }

          throw new InvalidLoginError(
            "Error de conexión con el servidor",
            "InvalidCredentials"
          );
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      return { ...token, ...user };
    },
    async session({ session, token }) {
      session.user = token as never;
      return session;
    },
    async authorized({ auth }) {
      return !!auth;
    },
  },
});

