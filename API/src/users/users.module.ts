import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { BullModule } from '@nestjs/bullmq';
import { MailModule } from 'src/mail/mail.module';

@Module({
  controllers: [],
  providers: [UsersService],
  imports: [PrismaModule, MailModule],
  exports: [UsersService],
})
export class UsersModule {}
