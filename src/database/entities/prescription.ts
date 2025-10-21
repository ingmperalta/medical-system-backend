import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { PrescriptionDetail } from './prescription-detail';
import { Doctor } from './doctor';
import { Patient } from './patient';

@Entity('prescriptions')
export class Prescription {
    @PrimaryGeneratedColumn()
    id?: number
    @Column('int')
    idPatient: number
    @Column('int')
    idDoctor: number
    @Column()
    diagnosis?: string
    @Column()
    generalInstructions?: string
    @Column()
    aditionalNotes?: string
    @Column('int')
    createdBy: number
    @CreateDateColumn({ type: 'timestamp' })
    createdAt: Date
    @Column('int')
    updatedBy?: number
    @CreateDateColumn({ type: 'timestamp' })
    updatedAt?: Date
    @Column('int')
    idStatus: number
    @Column({default: true})
    active?: boolean

    @OneToMany(() => PrescriptionDetail, (prescriptionDetail) => prescriptionDetail.prescription)
    details: PrescriptionDetail[]    

    @ManyToOne(() => Patient, (patient) => patient.prescription)
    @JoinColumn({ name: 'idPatient' })
    patient: Patient

    @ManyToOne(() => Doctor, (doctor) => doctor.prescription)
    @JoinColumn({ name: 'idDoctor' })
    doctor: Doctor
}