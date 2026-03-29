import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async checkUsernameAvailability(username: string) {
    const existing = await this.prisma.user.findUnique({
      where: { username },
    });

    if (!existing) {
      return { available: true, suggestions: [] };
    }

    const suggestions = [
      `${username}${Math.floor(Math.random() * 1000)}`,
      `${username}_${Math.floor(Math.random() * 100)}`,
      `the${username}${Math.floor(Math.random() * 100)}`,
    ];

    return { available: false, suggestions };
  }

  async updateUserUsername(userId: string, username: string) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.user.findUnique({ where: { username } });
      if (existing && existing.id !== userId) {
        throw new ConflictException('Username already taken');
      }

      const user = await tx.user.update({
        where: { id: userId },
        data: { username },
      });

      return user;
    });
  }
}
