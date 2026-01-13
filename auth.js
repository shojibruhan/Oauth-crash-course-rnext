import { MongoDBAdapter } from "@auth/mongodb-adapter";
import NextAuth from "next-auth";
import CredentialProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { dbConnect } from "./lib/mongo";
import client from "./lib/mongoClientPromis";
import { userModel } from "./models/user-models";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: MongoDBAdapter(client, { databaseName: process.env.ENVIRONMENT }),
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    CredentialProvider({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        if (credentials === null) return null;
        await dbConnect();
        try {
          const user = await userModel.findOne({ email: credentials?.email });
          if (user) {
            const isMatch = user?.password === credentials?.password;

            if (isMatch) {
              return user;
            } else {
              throw new Error("Invalid user email or password!");
            }
          } else {
            throw new Error("No user found!");
          }
        } catch (err) {
          throw new Error(err);
        }
      },
    }),
  ],
});
