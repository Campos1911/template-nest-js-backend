import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const user = await this.userService.findByEmail(registerDto.email);

    if (user) {
      throw new ConflictException('Email já cadastrado!');
    }

    const salt = await bcrypt.genSalt();
    const senhaHash = await bcrypt.hash(registerDto.senha, salt);

    return this.userService.create({ ...registerDto, senha: senhaHash });
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.verifyUserExistence(loginDto.email);

    const validPass = await bcrypt.compare(loginDto.senha, user.senha);

    if (!validPass) {
      throw new UnauthorizedException('Senha inválida');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      nome: user.nome,
    };

    return {
      access_token: await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
      }),
      payload,
    };
  }
}
