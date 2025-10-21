import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Prescription } from 'src/database/entities/prescription';
import { EntityManager, Repository } from 'typeorm';
import { PrescriptionDto } from './dto/prescription.dto';
import { PrescriptionDetail } from 'src/database/entities/prescription-detail';

@Injectable()
export class PrescriptionService {
    constructor(
        @InjectRepository(Prescription)
        private prescriptionEntity: Repository<Prescription>
    ) { }
    async get ( prescriptionID : number ) {
        let prescription = await this.prescriptionEntity.findOne({
            where: { id: prescriptionID },
            relations: [
                'details', 
                'patient', 
                'doctor',
                'doctor.specialty',
                'doctor.institution'
            ]
        })

        if ( !prescriptionID )
            return null

        return prescription
    }
    save ( prescription : PrescriptionDto, idDoctor: number ) : Promise<number> {
        const response = this.prescriptionEntity.manager.transaction(async (entityManager: EntityManager) => {

            const prescriptionEntity = new Prescription()
            if ( prescription.id !== undefined && prescription.id !== null )
                prescriptionEntity.id = prescription.id

            if ( prescription.diagnosis !== undefined && prescription.diagnosis !== null )
                prescriptionEntity.diagnosis = prescription.diagnosis

            if ( prescription.generalInstructions !== undefined && prescription.generalInstructions !== null )
                prescriptionEntity.generalInstructions = prescription.generalInstructions

            if ( prescription.aditionalNotes !== undefined && prescription.aditionalNotes !== null )
                prescriptionEntity.aditionalNotes = prescription.aditionalNotes
                      
            prescriptionEntity.idPatient = prescription.idPatient
            prescriptionEntity.idDoctor = idDoctor
            prescriptionEntity.createdBy = idDoctor
            prescriptionEntity.idStatus = 1
                
            const prescriptionResponse = await entityManager.getRepository(Prescription).save( prescriptionEntity )

            if ( prescription.details.length )
                for( let counter = 0; counter < prescription.details.length; counter++ )
                {
                    const prescriptionDetailEntity = new PrescriptionDetail()
                    const detailObject = prescription.details[counter]

                    if ( detailObject.id !== undefined && detailObject.id !== null )
                        prescriptionDetailEntity.id = detailObject.id

                    prescriptionDetailEntity.prescriptionId = prescriptionResponse.id
                    prescriptionDetailEntity.medicalName = detailObject.medicalName

                    if ( detailObject.dose !== undefined && detailObject.dose !== null )
                        prescriptionDetailEntity.dose = detailObject.dose

                    if ( detailObject.frequency !== undefined && detailObject.frequency !== null )
                        prescriptionDetailEntity.frequency = detailObject.frequency

                    if ( detailObject.duration !== undefined && detailObject.duration !== null )
                        prescriptionDetailEntity.duration = detailObject.duration

                    if ( detailObject.notes !== undefined && detailObject.notes !== null )
                        prescriptionDetailEntity.notes = detailObject.notes

                    await entityManager.getRepository(PrescriptionDetail).save( prescriptionDetailEntity )
                }

            return prescriptionResponse.id
        })
        return response
    }
}
