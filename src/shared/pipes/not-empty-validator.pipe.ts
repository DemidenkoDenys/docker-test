import { Injectable, PipeTransform, BadRequestException } from '@nestjs/common';
import { isObject } from 'class-validator';

@Injectable()
export class NotEmptyPipe
  implements PipeTransform<Object | any[], Object | any[]>
{
  transform(value: Object | any[]) {
    if (isObject(value) && !Object.keys(value)?.length) {
      throw new BadRequestException('Body should not be empty');
    }
    if (Array.isArray(value) && !value?.length) {
      throw new BadRequestException('Body should not be empty');
    }
    return value;
  }
}
