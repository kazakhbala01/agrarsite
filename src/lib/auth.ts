import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import NextAuth, { type NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { z } from "zod";

import { prisma } from "@/lib/db";

export const adminCredentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type VerifiedAdmin = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export async function verifyAdminCredentials(
  rawCredentials: unknown
): Promise<VerifiedAdmin | null> {
  const credentials = adminCredentialsSchema.safeParse(rawCredentials);

  if (!credentials.success) {
    return null;
  }

  const admin = await prisma.admin.findUnique({
    where: {
      email: credentials.data.email,
    },
  });

  if (!admin) {
    return null;
  }

  const passwordMatches = await bcrypt.compare(
    credentials.data.password,
    admin.password
  );

  if (!passwordMatches) {
    return null;
  }

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  };
}

export const authConfig = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        return await verifyAdminCredentials(credentials);
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        token.role = (user as any).role;
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (session.user as any).role = token.role;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  pages: {
    signIn: "/admin/login",
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
