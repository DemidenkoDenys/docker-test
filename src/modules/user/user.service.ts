import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../core/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async login(username: string, password: string) {
    const user = await this.prisma.user.findFirst({ where: { username } });

    if (!user) {
      throw new NotFoundException('Could not find the user');
    }

    const isValid = await bcrypt.compareSync(password, user.password);

    if (!isValid) {
      throw new UnauthorizedException();
    }

    return {
      access_token: this.jwtService.sign({
        username: user.username,
        sub: user.id,
      }),
    };
  }

  async subscriptions(id: number): Promise<any[]> {
    return await this.prisma.user.findMany({
      where: { id },
    });
  }
}
