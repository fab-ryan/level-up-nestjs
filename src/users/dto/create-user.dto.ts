import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @IsNotEmpty({
    message: 'Name should not be empty',
  })
  name: string;

  @IsNotEmpty({
    message: 'Email should not be empty',
  })
  @IsEmail()
  @IsString()
  email: string;

  @IsNotEmpty({
    message: 'Password should not be empty',
  })
  password: string;

  @IsNotEmpty({
    message: 'Bio should not be empty',
  })
  bio: string;

  @IsOptional()
  role: UserRole;
}
