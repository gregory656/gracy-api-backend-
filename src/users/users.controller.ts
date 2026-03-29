import { Controller, Get, Query, Patch, Param, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('check-username')
  async checkUsername(@Query('username') username: string) {
    return this.usersService.checkUsernameAvailability(username);
  }

  @Patch(':id/username')
  async updateUsername(
    @Param('id') userId: string,
    @Body() body: { username: string },
  ) {
    return this.usersService.updateUserUsername(userId, body.username);
  }
}
