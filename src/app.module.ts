import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoffeesModule } from './coffees/coffees.module';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { IamModule } from './iam/iam.module';

@Module({
  imports: [
    CoffeesModule,
    UsersModule,
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: configService.get('POSTGRES_PASSWORD'),
        database: 'postgres',
        autoLoadEntities: true,
        synchronize: true, // DEVELOPMENT ONLY
      }),
      inject: [ConfigService],
    }),
    IamModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
