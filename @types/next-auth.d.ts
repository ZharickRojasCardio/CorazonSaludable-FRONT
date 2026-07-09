import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      acceptedLegalTerms: boolean;
      email: string;
      exp: number;
      iat: number;
      id: string;
      jti: string;
      name: string;
      requestChangePassword: boolean;
      sub: string;
      token: string;
      rol: string;
    };
  }
}
