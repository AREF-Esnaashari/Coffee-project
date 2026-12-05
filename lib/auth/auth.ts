import { betterAuth, type BetterAuthOptions } from 'better-auth';
import connectDB from '../db/conectdb';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { admin, customSession } from 'better-auth/plugins';

const mongoose = await connectDB();
const client = mongoose.connection.getClient();

const options = {
  trustedOrigins: ['https://coffee-project-brown.vercel.app'],
  database: mongodbAdapter(client.db(), { client }),
  emailAndPassword: { enabled: true },
  user: {
    deleteUser: {
      enabled: true,
    },
  },
  plugins: [admin()],
} satisfies BetterAuthOptions;

export const auth = betterAuth({
  ...options,
  plugins: [
    ...options.plugins,
    customSession(async ({ user, session }) => {
      const { token, ...safeSession } = session;

      return {
        user,
        session: safeSession,
      };
    }, options),
  ],
});
