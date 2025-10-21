import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Patient } from 'src/database/entities/patient';
import { Repository } from 'typeorm';
import { PatientDto } from './dto/patient.dto';

@Injectable()
export class PatientService {
    constructor(
        @InjectRepository(Patient)
        private patientEntity: Repository<Patient>
    ) { }
    async getPatients(idDoctor: number) : Promise<Patient[]> {
        return await this.patientEntity.findBy({active: true, createdBy: idDoctor})
    }
    async save (patient: PatientDto, createdBy: number) : Promise<number> {
        //Hay que agregar que valide el usuario o en su defecto los medicos...
        let consultPatient = null
        
        if ( patient.idNumber !== undefined && patient.idNumber !== null && patient.idNumber.length )
            consultPatient = await this.patientEntity.findOneBy({idNumber: patient.idNumber})

        const patientEntity = new Patient()
        patientEntity.firstName = patient.firstName
        patientEntity.lastName = patient.lastName
        patientEntity.idNumber = patient.idNumber
        patientEntity.gender = patient.gender
        patientEntity.age = patient.age
        patientEntity.createdBy = createdBy

        if ( consultPatient !== undefined && consultPatient !== null && consultPatient.id > 0 )
        {
            await this.patientEntity.update({id: consultPatient.id}, patientEntity)
            return consultPatient.id
        }

        const patientResource = await this.patientEntity.save(patientEntity)
        return patientResource.id
    }
}
