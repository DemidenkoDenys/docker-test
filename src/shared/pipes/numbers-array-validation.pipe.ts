import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { isInt } from 'class-validator';

@Injectable()
export class ParseNumbersArrayPipe
  implements PipeTransform<number[], number[]>
{
  transform(numbers: number[]) {
    if (!Array.isArray(numbers)) {
      throw new BadRequestException({ body: 'Value is not a numbers array' });
    }

    if (!numbers?.length) {
      throw new BadRequestException({ body: 'Any number provided in array' });
    }

    if (!numbers.every(isInt)) {
      throw new BadRequestException({
        body: 'Every array item must be a number',
      });
    }

    if (numbers.length !== [...new Set(numbers)].length) {
      throw new BadRequestException({ body: 'Every id must be unique' });
    }

    return numbers;
  }
}
