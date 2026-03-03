import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Este decorator customizado limpa o código do Controller,
// extraindo o 'user' que o AuthGuard colocou na Request.
export const ActiveUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user; // Retorna o payload do JWT (sub, email, nome)
  },
);
