import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from 'src/database/entities/doctor';
import { Specialty } from 'src/database/entities/specialty';
import { EntityManager, Repository } from 'typeorm';
import { DoctorDto } from './dto/doctor.dto';
import { Auth } from './interfaces/auth.interface';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from 'src/interfaces/jwt-payload.interface';
import { Institution } from 'src/database/entities/institution';
const md5 = require('md5');

@Injectable()
export class DoctorService {
    constructor(
        @InjectRepository(Doctor)
        private doctorEntity: Repository<Doctor>,
        @InjectRepository(Specialty)
        private specialtyEntity: Repository<Specialty>,
        @InjectRepository(Institution)
        private institutionEntity: Repository<Institution>,
        private jwtService: JwtService
    ) { }
    private hashString(input : string) : string {
        return md5(input).toString(); // Convierte el hash a formato de cadena hexadecimal
    }
    async getSpecialties ( ) {
        return await this.specialtyEntity.findBy({active: true})
    }
    async getInstitutions ( ) {
        return await this.institutionEntity.findBy({active: true})
    }
    async get ( doctorID : number ) {
        let doctor = await this.doctorEntity.findOne({
            where: { id: doctorID },
            relations: ['doctors']
        })

        if ( !doctorID )
            return null

        return doctor
    }
    async auth ( parameters : Auth ) : Promise<{
        message: string,
        code: number,
        data?: any
    }> 
    {
        try {

            const doctorResource = await this.doctorEntity.query<Doctor[]>(`                
                select
		            *
                from
                    doctors
                where
                    TRIM( LOWER( userName ) ) = TRIM( LOWER( '${parameters.userName}' ) )
                    and userPass = md5('${parameters.password}')
                    and active = true
            `);

            if ( doctorResource.length < 1 ) {
                return {
                    message: "No tienes permiso para esta aplicación",
                    code: 404
                }
            }

            const doctor : Doctor = doctorResource[0];

            const payload : JwtPayload = {
                id: doctor.id,
                firstName: doctor.firstName,
                lastName: doctor.lastName,
                userName: doctor.userName
            }

            let res : any = {
                token: this.jwtService.sign(payload),
                ...payload
            }            

            return {
                message: "Authentication successfully",
                code: 200,
                data: res
            };

        } catch (err : any) {
            console.log(':err:', err);
            if ( err.message !== undefined && err.message !== null ) {
                return {
                    message: err.message,
                    code: 400
                }
            }
            if ( err.sqlMessage ) {
                return {
                    message: err.sqlMessage,
                    code: 400
                }
            }
        }
    }
    async create ( parameters: DoctorDto ) : Promise<{
        doctorId: number
    }>
    {
        const doctorResponse = await this.doctorEntity.manager.transaction(async(entityManager: EntityManager) => {
            const doctor = await entityManager.getRepository(Doctor).save({
                firstName: parameters.firstName,
                lastName: parameters.lastName,
                idSpecialty: parameters.idSpecialty,
                idInstitution: parameters.idInstitution,
                office: parameters.office,
                address: parameters.address,
                phoneNumber: parameters.phoneNumber,
                mobileNumber: parameters.mobileNumber,
                extNumber: parameters.extNumber,
                color: parameters.color,
                userName: parameters.userName,
                userPass: this.hashString(parameters.userPass),
                createdBy: 1
            })      

            return {
                doctorId: doctor.id
            }
        })

        return doctorResponse
    }
}
