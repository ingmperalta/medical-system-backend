import { Module } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { PrescriptionController } from './prescription.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prescription } from 'src/database/entities/prescription';
import { PrescriptionDetail } from 'src/database/entities/prescription-detail';

@Module({
  imports: [
    TypeOrmModule.forFeature([Prescription, PrescriptionDetail])
  ],
  controllers: [PrescriptionController],
  providers: [PrescriptionService],
})
export class PrescriptionModule {}
