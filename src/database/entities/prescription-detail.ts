import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Prescription } from './prescription';

@Entity('prescription_details')
export class PrescriptionDetail {
    @PrimaryGeneratedColumn()
    id?: number
    @Column('int')
    prescriptionId: number
    @Column()
    medicalName: string
    @Column()
    dose?: string
    @Column()
    frequency?: string
    @Column()
    duration?: string
    @Column()
    notes?: string
    @Column({default: true})
    active?: boolean

    @ManyToOne(() => Prescription, (prescription) => prescription.details)
    @JoinColumn({ name: 'prescriptionId' })
    prescription: Prescription
}