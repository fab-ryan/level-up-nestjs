import { Module } from '@nestjs/common';

import { UsersModule } from './users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseConfig } from './config/db.config';
import { DbModule } from './config/db.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [DatabaseConfig],
      envFilePath: ['.env', '.env.local'],
    }),
    DbModule,

    UsersModule,
  ],
  providers: [ConfigService],
})
export class AppModule {}
