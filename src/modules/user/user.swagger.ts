import { HttpStatus } from '@nestjs/common';
import { SwaggerConfig } from 'src/core/swagger/swagger.types';
import { UserController } from './user.controller';

export const userSwaggerConfig: Record<keyof UserController, SwaggerConfig> = {
  login: {
    description: 'Login user',
    isPublic: true,
    responses: [
      {
        type: String,
        status: HttpStatus.OK,
        description: 'Success',
      },
    ],
  },

  subscriptions: {
    description: 'Get all user subscriptions',
    responses: [
      {
        type: [],
        status: HttpStatus.OK,
        description: 'Success',
      },
    ],
  },
};
