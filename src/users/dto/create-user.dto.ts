import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';  //data trasnfer object issy rules ki tarha istmal krty hein

export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;
}
