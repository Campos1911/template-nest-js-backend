import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { MailService } from './mail.service';

@Module({
  imports: [
    // Registramos a fila aqui, isolada
    BullModule.registerQueue({
      name: 'email',
    }),
  ],
  providers: [MailService],
  exports: [MailService], // Exportamos apenas o Service
})
export class MailModule {}
