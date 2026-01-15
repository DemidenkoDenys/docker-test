import { log } from '../utils/log.utils';
import { map } from 'lodash';
import { LogState } from '../enums/log.enums';
import { isObject } from '../utils/common.utils';
import { AppLogger } from 'src/core/logger/app.logger';

export const LogMethodsDecorator = process.env.DEV_MODE
  ? (target: Object, name: string, descriptor: PropertyDescriptor) => {
      const logger = new AppLogger();

      const method = descriptor.value;
      const service = target['name'];

      if (!method.name || !method.name.includes('_')) {
        descriptor.value = function (...args: any[]) {
          const Method = method.apply(this, args);
          const params = getParams(args);

          log(service + '.' + name + '(' + params + ')', LogState.Info, true);
          logger.method(service + '.' + name + '(' + params + ')');

          return Method;
        };
      }
    }
  : () => {};

export const getParams = (args) => {
  return Array.isArray(args)
    ? map(args, (arg) => (isObject(arg) ? JSON.stringify(arg) : arg))?.join(
        ', ',
      )
    : isObject(args)
    ? JSON.stringify(args)
    : args;
};
