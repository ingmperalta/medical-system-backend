import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Prescription } from './prescription';

@Entity('patients')
export class Patient {
    @PrimaryGeneratedColumn()
    id?: number
    @Column()
    firstName: string
    @Column()
    lastName?: string
    @Column()
    idNumber?: string
    @Column()
    gender: string
    @Column()
    age?: number
    @Column('int')
    createdBy: number
    @CreateDateColumn({ type: 'timestamp' })
    createdAt: Date
    @Column('int')
    updatedBy?: number
    @CreateDateColumn({ type: 'timestamp' })
    updatedAt?: Date
    @Column({default: true})
    active?: boolean

    @OneToMany(() => Prescription, (prescription) => prescription.patient)
    prescription: Prescription[]
}