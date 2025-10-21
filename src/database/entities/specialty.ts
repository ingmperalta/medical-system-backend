import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Doctor } from './doctor';

@Entity('specialties')
export class Specialty {
    @PrimaryGeneratedColumn()
    id?: number
    @Column()
    description: string
    @Column({default: true})
    active?: boolean

    @OneToMany(() => Doctor, (doctor) => doctor.specialty)
    doctors: Doctor[]
}