import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, isString, Min } from 'class-validator';

export class PatientDto {
    @ApiProperty()
    @IsOptional()
    @IsNumber()
    id?: number
    @IsNotEmpty()
    @IsString()
    firstName: string
    @IsOptional()
    @IsString()
    lastName?: string
    @IsOptional()
    @IsString()
    idNumber?: string
    @IsNotEmpty()
    @IsString()
    gender: string
    @Min(1)
    @IsNumber()
    age: number
}