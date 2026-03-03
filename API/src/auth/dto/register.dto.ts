import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class RegisterDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsEmail({}, { message: 'Envie um email válido' })
  email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @Length(5, 155, { message: 'Envie uma senha com mais de 5 caracteres' })
  senha: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nome: string;
}
