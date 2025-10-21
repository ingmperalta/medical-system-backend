import { ApiProperty } from "@nestjs/swagger"

export class JwtPayloadResponse {
    @ApiProperty({name: "id", type: Number})
    id: number
    @ApiProperty({type: Number})
    firstName: string
    @ApiProperty({type: String})
    lastName: string
    @ApiProperty({type: String})
    userName: string
}