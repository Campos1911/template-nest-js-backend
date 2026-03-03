import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  @IsEmail({}, { message: 'Envie um email válido' })
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(5, 155, { message: 'Envie uma senha com mais de 5 caracteres' })
  senha: string;
}
