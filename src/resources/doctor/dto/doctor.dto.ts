import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator"

export class DoctorDto {
    @ApiProperty()
    @IsOptional()
    @IsNumber()
    id?: number
    @IsNotEmpty()
    @IsString()
    firstName: string
    @IsNotEmpty()
    @IsString()
    lastName: string
    @Min(1)
    @IsNumber()
    idSpecialty: number
    @Min(1)
    @IsNumber()
    idInstitution: number
    @IsNotEmpty()
    @IsString()
    office: string
    @IsNotEmpty()
    @IsString()
    address: string
    @IsOptional()
    @IsString()
    phoneNumber: string
    @IsNotEmpty()
    @IsString()
    mobileNumber: string
    @IsOptional()
    @IsString()
    extNumber: string
    @IsNotEmpty()
    @IsString()
    color: string
    @IsNotEmpty()
    @IsString()
    userName: string
    @IsNotEmpty()
    @IsString()
    userPass: string
}

export class UserDoctor {
    @ApiProperty({example: 'example', description: 'User name'})
    @IsNotEmpty()
    @IsString()
    userName: string;
    @ApiProperty({example: '**********', description: 'User password'})
    @IsNotEmpty()
    @IsString()
    password: string;
}