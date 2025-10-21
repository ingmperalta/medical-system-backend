import { BadRequestException, Body, Controller, Get, NotFoundException, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { DoctorDto, UserDoctor } from './dto/doctor.dto';
import { Response, Request } from 'express';

@Controller({
  path: 'doctor',
  version: '1.0'
})
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}
  @Get('specialties')
  getSpecialties() {
    return this.doctorService.getSpecialties()
  }
  @Get('institutions')
  getInstitutions() {
    return this.doctorService.getInstitutions()
  }
  @Post('auth')
  async auth (@Body() parameters: UserDoctor, @Res({ passthrough: true }) res: Response,) {
    try {      
      const auth = await this.doctorService.auth(parameters)

      if ( auth.code === 400 )
      {
        throw new NotFoundException(auth.message)
      }

      if ( auth.code === 404 )
      {
        throw new BadRequestException(auth.message)
      }

      console.log('before set cookies',auth)
      // 🔐 Guardamos el token en una cookie HTTP-only
      res.cookie('token', auth.data.token, {
        httpOnly: true,
        secure: true, // true en producción con HTTPS
        sameSite: 'lax',
        path: '/',
        // maxAge: 1000 * 60 * 60, // 1 hora
        maxAge: 1000 * 60 * 60 * 8, // 8 hora
      });
      console.log('after set cookies')
      return auth
    } catch ( error ) {
      console.log('error')
      throw new BadRequestException(error)
    }
  }
  @Post('checkSession')
  async checkSession(@Req() req: Request) {
    const token = req.cookies['token']; // nombre de la cookie
    if (!token) {
      throw new UnauthorizedException('No hay cookie activa');
    }
    return true
  }
  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('token');
    return { message: 'Logout exitoso' };
  }
  @Post()
  save (@Body() parameters: DoctorDto) {
    try {
      return this.doctorService.create( parameters )
    } catch ( error ) {
      return {
        doctorId: -1
      }
    }
  }  
}
