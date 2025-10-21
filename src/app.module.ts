import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrescriptionModule } from './resources/prescription/prescription.module';
import mysqlSource from './database/mysql-source';
import { ConfigurationModule } from './config/configuration.module';
import { PatientModule } from './resources/patient/patient.module';
import { DoctorModule } from './resources/doctor/doctor.module';

@Module({
  imports: [
    mysqlSource,    
    PatientModule,
    PrescriptionModule,
    DoctorModule,
    ConfigurationModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
