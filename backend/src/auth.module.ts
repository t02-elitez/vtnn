import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from 'dotenv';
import { AuthController } from './presentation/controllers/auth.controller';
import { LoginUseCase } from '@application/use-cases/users/login.use-case';
import { RegisterUseCase } from '@application/use-cases/users/register.use-case';
import { JwtStrategy } from '@infrastructure/auth/jwt.strategy';
import { TypeOrmUserRepository } from '@infrastructure/persistence/typeorm/user.repository';
import { UserOrmEntity } from '@infrastructure/persistence/entities/user.orm-entity';
import { USER_PORT } from '@domain/ports/user.port';

config();

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
      signOptions: { expiresIn: '24h' },
    }),
    TypeOrmModule.forFeature([UserOrmEntity]),
  ],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    RegisterUseCase,
    JwtStrategy,
    {
      provide: USER_PORT,
      useClass: TypeOrmUserRepository,
    },
  ],
  exports: [JwtModule, PassportModule, JwtStrategy, USER_PORT],
})
export class AuthModule {}