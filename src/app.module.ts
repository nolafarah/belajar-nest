import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { mysql } from '../config/database.config';

@Module({
  imports: [UserModule, mysql],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
