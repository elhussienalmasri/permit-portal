import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';

import { Response } from 'express';

import { JwtAuthGuard } from './jwt-auth.guard';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('signup')
  async signUp(@Body() signupData: SignupDto) {
    // await is important so NestJS knows about the exception
    await this.authService.signup(signupData);
    return { message: 'User created successfully' }; // only if creation succeeds
  }


  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { accessToken, userId } = await this.authService.login(body);

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: 'lax',
      secure: true
    });

    return {
      message: 'Logged in successfully',
      userId,
    };
  }


  @Post('logout')
  async logout(
    @Res({ passthrough: true }) res: Response,
  ) {
    try {

      // Clear the cookie by setting it expired
      res.cookie('access_token', '', {
        httpOnly: true,
        expires: new Date(0),
        sameSite: 'lax',
        secure: true, // match login cookie options
      });

      res.status(200).json({ success: true, message: 'Logged out successfully' });
    } catch (error: any) {
      console.log('Error in logout controller:', error.message);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }


  @Get('user')
  @UseGuards(JwtAuthGuard)
  getUser(@Req() req) {
    // req.user is populated by JwtStrategy
    return req.user;
  }
}