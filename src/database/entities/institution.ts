import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Doctor } from './doctor';

@Entity('institutions')
export class Institution {
    @PrimaryGeneratedColumn()
    id?: number
    @Column()
    institutionName: string
    @Column()
    logo: string
    @Column()
    phoneNumber?: string
    @Column()
    address?: string
    @Column({default: true})
    active?: boolean

    @OneToMany(() => Doctor, (doctor) => doctor.institution)
    doctors: Doctor[]
}