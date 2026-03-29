import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './database/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /**
   * Connectivity test endpoint.
   *
   * GET /users
   *
   * Returns all users using Prisma.
   *
   * Auth-ready note:
   * - This intentionally returns raw rows for now (including `password`).
   * - When we implement JWT + bcrypt, we should:
   *   - hash passwords on create
   *   - never return password hashes (use DTOs / `select`)
   *   - move this into a proper UsersModule (controller + service).
   */
  @Get('users')
  async getUsers() {
    return this.prisma.user.findMany();
  }
}
