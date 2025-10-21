import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConfigJwtService {
    constructor(private readonly configService: ConfigService){}
    get JwtSecret() : string {
        return this.configService.get<string>("JWT_SECRET");
    }
    get JwtExpire() : string {
        return this.configService.get<string>("JWT_EXPIRE");
    }
}
