import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './database/prisma.service';
import { UsersModule } from './users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [AppController],
  // Providers can now inject PrismaService anywhere (controllers/services).
  providers: [AppService, PrismaService],
})
export class AppModule {}
