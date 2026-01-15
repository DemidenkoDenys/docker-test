import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class UserLoginBody {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String,
    example: 'Den',
    required: true,
    nullable: false,
    description: 'name of the user',
  })
  username: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String,
    example: "1",
    required: true,
    nullable: false,
    description: 'password',
  })
  password: string;
}
