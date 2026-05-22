import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  // Validate user credentials against the database using email and password
  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userRepo.findOne({ where: { email } });
    
    if (!user) return null;
    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) return null;
    // Return minimal user data needed for JWT payload
    return { userId: user.id, email: user.email };
  }

  async login(user: any) {
    const payload = { sub: user.userId, email: user.email };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
