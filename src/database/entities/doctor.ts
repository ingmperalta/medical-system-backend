import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Prescription } from './prescription';
import { Specialty } from './specialty';
import { Institution } from './institution';

@Entity('doctors')
export class Doctor {
    @PrimaryGeneratedColumn()
    id?: number
    @Column()
    firstName: string
    @Column()
    lastName?: string
    @Column()
    idSpecialty: number
    @Column()
    idInstitution: number
    @Column()
    office?: string
    @Column()
    address?: string
    @Column()
    phoneNumber?: string
    @Column()
    mobileNumber?: string
    @Column()
    extNumber?: string
    @Column()
    color?: string
    @Column()
    userName?: string
    @Column()
    userPass?: string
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

    @OneToMany(() => Prescription, (prescription) => prescription.doctor)
    prescription: Prescription[]

    @ManyToOne(() => Specialty, (specialty) => specialty.doctors)
    @JoinColumn({ name: 'idSpecialty' })
    specialty: Specialty

    @ManyToOne(() => Institution, (institution) => institution.doctors)
    @JoinColumn({ name: 'idInstitution' })
    institution: Institution
}