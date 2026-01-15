import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(' ')[1];

    if (token) {
      try {
        const decodedToken = jwt.verify(token, process.env.AUTH_SECRET_KEY);
        req.query.userId = `${decodedToken.sub}`;
      } catch (error) {
        console.error('Error decoding token:', error.message);
      }
    }

    next();
  }
}
