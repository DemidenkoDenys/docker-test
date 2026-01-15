import {
  Injectable,
  PipeTransform,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class ValidateInt implements PipeTransform<string, number> {
  transform(number: string, meta: ArgumentMetadata) {
    const name = '"' + meta.data + '"';

    if (!Number.isSafeInteger(+number)) {
      throw new BadRequestException(name + ' is unsupportable number');
    }

    if (+number < -2147483647 || +number > 2147483647) {
      throw new BadRequestException(
        name + ' must be positive INT4 number (1 ... +2147483647)',
      );
    }

    if (+number < 0) {
      throw new BadRequestException('Negative ' + name + +' is not allowed');
    }

    return +number;
  }
}
