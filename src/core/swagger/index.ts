import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';

import { SwaggerConfig } from './swagger.types';
import { IS_PUBLIC_KEY } from '../auth/auth.public';

export function Swagger(configs: Record<string, SwaggerConfig>) {
  return function (target) {
    const proto = target.prototype;

    for (const methodName of Object.getOwnPropertyNames(proto)) {
      const method = Object.getOwnPropertyDescriptor(proto, methodName);
      const config = configs[methodName];
      const isMethod = method.value instanceof Function;

      if (config && isMethod && methodName !== 'constructor') {
        let body = {} as any;
        let operation = {} as any;
        let responses = [];

        if (config.description) {
          operation.summary = config.description;
        }

        if (config?.body) {
          body.type = config.body;
        }

        if (config?.responses && Array.isArray(config.responses)) {
          config.responses.forEach((response, index) => {
            if (!responses[index]) {
              responses.push({});
            }
            if (response.status) {
              responses[index].status = response.status;
            }
            if (response.type) {
              responses[index].type = response.type;
            }
            if (response.isArray) {
              responses[index].isArray = response.isArray;
            }
            if (response.description) {
              responses[index].description = response.description;
            }
          });
        }

        if (Object.keys(body).length) {
          ApiBody(body)(proto, methodName, method);
        }

        if (Object.keys(operation).length) {
          ApiOperation(operation)(proto, methodName, method);
        }

        if (responses.length) {
          responses.forEach((response) =>
            ApiResponse(response)(proto, methodName, method),
          );
        }

        if (!config[IS_PUBLIC_KEY]) {
          ApiBearerAuth()(proto, methodName, method);
        }
      }
    }
    return target;
  };
}
