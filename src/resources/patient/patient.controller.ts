import { BadRequestException, Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PatientService } from './patient.service';
import { PatientDto } from './dto/patient.dto';
import { JwtAuthGuard } from 'src/strategies/jwt-auth.guard';
import { GetUser } from 'src/decorators/get-user.decorator';
import { JwtPayload } from 'src/interfaces/jwt-payload.interface';

@Controller({
  path: 'patient',
  version: '1.0'
})
export class PatientController {
  constructor(private readonly patientService: PatientService) {}
  @UseGuards(JwtAuthGuard)
  @Get()
  getPatients ( @GetUser() user: JwtPayload ) {
    return this.patientService.getPatients(user.id)
  }
  @UseGuards(JwtAuthGuard)
  @Post()
  async save (@Body() patient: PatientDto, @GetUser() user: JwtPayload) : Promise<{
    patientId: number,
    message: string
    status: boolean
  }> {
    if ( patient === undefined || patient === null ) {
      throw new BadRequestException("No se encontraron datos del paciente");
    }
    try {
      console.log('patient>>',patient)
      const patientID = await this.patientService.save( patient, user.id )
      return {
        patientId: patientID,
        message: "El paciente ha sido registrado",
        status: true
      }
    } catch ( error ) {
      return {
        patientId: -1,
        message: error,
        status: false
      }
    }
  }
}
