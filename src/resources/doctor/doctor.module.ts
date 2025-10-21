import { Module } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { DoctorController } from './doctor.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from 'src/database/entities/doctor';
import { Specialty } from 'src/database/entities/specialty';
import { JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import jwtSource from 'src/strategies/jwt-source';
import { JwtStrategy } from 'src/strategies/jwt.strategy';
import { ConfigurationModule } from 'src/config/configuration.module';
import { Institution } from 'src/database/entities/institution';

@Module({
  imports: [
    PassportModule,
    TypeOrmModule.forFeature([Doctor, Specialty, Institution]),
    jwtSource,
    ConfigurationModule
  ],
  controllers: [DoctorController],
  providers: [DoctorService, JwtStrategy],
  exports: [DoctorService]
})
export class DoctorModule {}
