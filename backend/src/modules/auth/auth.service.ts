import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import { conflict, unauthorized } from '../../lib/errors';
import { signToken } from '../../middleware/auth';

function publicUser(user: { id: string; email: string; name: string | null; createdAt: Date }) {
  return { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt };
}

export const authService = {
  async register(email: string, password: string, name?: string) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw conflict('An account with this email already exists');

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashed, name: name ?? null },
    });

    const token = signToken({ userId: user.id, email: user.email });
    return { token, user: publicUser(user) };
  },

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw unauthorized('Invalid email or password');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw unauthorized('Invalid email or password');

    const token = signToken({ userId: user.id, email: user.email });
    return { token, user: publicUser(user) };
  },

  async me(userId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw unauthorized('User no longer exists');
    return publicUser(user);
  },
};
