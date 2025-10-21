import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class PrescriptionDto {
    @ApiProperty()
    @IsOptional()
    @IsNumber()
    id?: number
    @Min(1)
    @IsNumber()
    idPatient: number    
    @IsOptional()
    @IsString()
    diagnosis?: string
    @IsOptional()
    @IsString()
    generalInstructions?: string
    @IsOptional()
    @IsString()
    aditionalNotes?: string
    @Min(1)
    @IsNumber()
    idStatus: number
    @IsArray()
    details: PrescriptionDtoDetail[]
}

class PrescriptionDtoDetail {
    @ApiProperty()
    @IsOptional()
    @IsNumber()
    id?: number
    @IsNotEmpty()
    @IsString()
    medicalName: string
    @IsOptional()
    @IsString()
    dose?: string
    @IsOptional()
    @IsString()
    frequency?: string
    @IsOptional()
    @IsString()
    duration?: string
    @IsOptional()
    @IsString()
    notes?: string
    @IsBoolean()
    active?: boolean
}