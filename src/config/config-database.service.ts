import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConfigDatabaseService {
    constructor(private readonly configService: ConfigService){}
    get DbHost() : string {
        return this.configService.get<string>("NEST_HOST");
    }
    get DbPort() : number {
        return this.configService.get<number>("NEST_DPORT");
    }
    get DbUser() : string {
        return this.configService.get<string>("NEST_USER");
    }
    get DbPassword() : string {
        return this.configService.get<string>("NEST_PASS");
    }
    get DbDatabase() : string {
        return this.configService.get<string>("NEST_DB");
    }
}
