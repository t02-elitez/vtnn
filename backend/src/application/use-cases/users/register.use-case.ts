import { Inject } from '@nestjs/common';
import { IUserPort, USER_PORT } from '@domain/ports/user.port';
import { hashPassword } from '@infrastructure/auth/hash.util';
import { RegisterDto } from '@application/dto/auth/register.dto';
import { UserRole } from '@domain/entities/user.entity';

export class RegisterUseCase {
  constructor(
    @Inject(USER_PORT) private readonly userPort: IUserPort,
  ) {}

  async execute(dto: RegisterDto) {
    // 1. Check user already exists
    const existingUserByUsername = await this.userPort.findByUsername(dto.username);
    if (existingUserByUsername) {
      throw new Error('Username already in use');
    }
    const existingUserByEmail = await this.userPort.findByEmail(dto.email);
    if (existingUserByEmail) {
      throw new Error('Email already in use');
    }

    // 2. Hash password
    const password = await hashPassword(dto.password);

    // 3. Create user
    return this.userPort.create({
      username: dto.username,
      email: dto.email,
      password,
      name: dto.name,
      phone: dto.phone,
      address: dto.address,
      role: UserRole.USER,
    });
  }
}