import { Inject } from '@nestjs/common';
import { IUserPort, USER_PORT } from '@domain/ports/user.port';
import { comparePassword } from '@infrastructure/auth/hash.util';
import { LoginDto } from '@application/dto/auth/login.dto';
import { User } from '@domain/entities/user.entity';

export class LoginUseCase {
  constructor(
    @Inject(USER_PORT) private readonly userPort: IUserPort,
  ) {}

  async execute(dto: LoginDto): Promise<Omit<User, 'password'>> {
    const user = await this.userPort.findByUsername(dto.username);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await comparePassword(dto.password, user.password);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Remove password before returning
    const { password, ...rest } = user;
    return rest;
  }
}