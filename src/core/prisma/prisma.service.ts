import { Injectable, OnModuleInit } from '@nestjs/common';
import { Prisma, PrismaClient } from '@prisma/client';
import { validatePrismaParams } from './prisma.utils';
import { AppLogger } from '../logger/app.logger';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private logger = new AppLogger();

  constructor() {
    super({
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'stdout', level: 'error' },
      ],
    });
  }

  async onModuleInit() {
    this.$on('query' as never, (event: Prisma.QueryEvent) => {
      this.logger.query(event.query);
    });

    this.$on('error' as never, (event: any) => {
      this.logger.error(event.message);
    });

    // TODO: prevent request when no where.clientId in specific model transactions (such as ['Transaction', 'Word', 'Subscription', ...])
    this.$use(async (params, next) => {
      validatePrismaParams(params);

      return await next(params);
    });

    await this.$connect();
  }
}
