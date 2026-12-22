import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsArray,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  profile?: {
    bio?: string;
    location?: string;
  };

  @IsOptional()
  @IsArray()
  skills?: string[];
}
