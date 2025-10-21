import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ConfigDatabaseService } from './config-database.service';
import { ConfigJwtService } from './config-jwt.service';

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: '.env.development'
        })
    ],
    providers: [ConfigDatabaseService, ConfigJwtService],
    exports: [ConfigDatabaseService, ConfigJwtService]
})
export class ConfigurationModule { }
