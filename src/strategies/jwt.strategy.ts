import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigJwtService } from "src/config/config-jwt.service";
import { InjectRepository } from "@nestjs/typeorm";
// import { Client } from "src/database/entities/api/Client";
import { Repository } from "typeorm";
import { Doctor } from "src/database/entities/doctor";
import { JwtPayloadResponse } from "src/classes/JwtPayloadResponse";
import { JwtPayload } from "src/interfaces/jwt-payload.interface";

@Injectable()
export class JwtStrategy extends PassportStrategy( Strategy ) {

    constructor(
        @InjectRepository(Doctor)
        private readonly userRepository: Repository<Doctor>,
        private readonly configJwtService: ConfigJwtService
    ) {        
        super({
            secretOrKey: configJwtService.JwtSecret,
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken()
        })
    }

    async validate(payload: JwtPayload): Promise<JwtPayloadResponse> {

        const { id } = payload;

        const user = await this.userRepository.findOneBy({id: id})

        if( !user ) 
            throw new UnauthorizedException('Token invalido!');

        if( !user.active ) 
            throw new UnauthorizedException('Token invalido!');

        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            userName: user.userName
        };
    }
}