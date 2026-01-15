import { ApiProperty } from '@nestjs/swagger';

export class CountDto {
  @ApiProperty({
    example: 21,
    description: 'Count of processed items',
  })
  count: number;
}
