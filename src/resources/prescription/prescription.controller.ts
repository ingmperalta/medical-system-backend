import { BadRequestException, Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { PrescriptionDto } from './dto/prescription.dto';
import { JwtAuthGuard } from 'src/strategies/jwt-auth.guard';
import { GetUser } from 'src/decorators/get-user.decorator';
import { JwtPayload } from 'src/interfaces/jwt-payload.interface';

@Controller({
  path: 'prescription',
  version: '1.0'
})
export class PrescriptionController {
  constructor(private readonly prescriptionService: PrescriptionService) {}  

  @UseGuards(JwtAuthGuard)
  @Get(':prescriptionID')
  get (@Param('prescriptionID') prescriptionID : number ) {
    const prescription = this.prescriptionService.get ( prescriptionID )
    if ( prescription === null )
      throw new BadRequestException("Prescripción no encontrada")

    return prescription
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async save ( @Body() prescription : PrescriptionDto, @GetUser() user: JwtPayload ) : Promise<{
    prescriptionId: number,
    message: string
    status: boolean
  }> {
    try {
      const prescriptionID = await this.prescriptionService.save( prescription, user.id )
      return {
        prescriptionId: prescriptionID,
        message: "La prescripción ha sido generada",
        status: true
      }
    } catch ( error ) {
      return {
        prescriptionId: -1,
        message: error,
        status: false
      }
    }
  }
}
