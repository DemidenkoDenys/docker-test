import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { USER } from './user.constants';
import { Public } from '../../core/auth/auth.public';
import { Swagger } from 'src/core/swagger';
import { UserService } from './user.service';
import { UserLoginBody } from './dto/user-login.body';
import { userSwaggerConfig } from './user.swagger';
import { HeaderUserIdQuery } from './dto/header-user-id.query';

@ApiTags(USER)
@Controller(USER)
@Swagger(userSwaggerConfig)
export class UserController {
  constructor(private service: UserService) {}

  @Post('login')
  @Public()
  async login(@Body() body: UserLoginBody) {
    return await this.service.login(body.username, body.password);
  }

  @Get('subscriptions')
  async subscriptions(
    @Query() query: HeaderUserIdQuery,
  ): Promise<any[]> {
    return await this.service.subscriptions(query.userId);
  }
}
