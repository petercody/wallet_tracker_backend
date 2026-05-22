import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiProperty,
  ApiResponse,
  ApiOperation,
} from '@nestjs/swagger';

import { AuthService } from './auth.service';

import { LoginDto, LoginResponse } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiBody({ type: LoginDto })
  @Post('login')
  @ApiOperation({ summary: 'User login and receive JWT token' })
  @ApiResponse({
    status: 201,
    description: 'Login successful',
    type: LoginResponse,
  })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponse> {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.authService.login(user);
  }
}
