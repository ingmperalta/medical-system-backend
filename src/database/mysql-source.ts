import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigDatabaseService } from "src/config/config-database.service";
import { ConfigurationModule } from "src/config/configuration.module";
// import { Message } from "./entities/main/Message";
// import { Recipient } from "./entities/main/Recipient";
// import { Lead } from "./entities/sales/Lead";

export default TypeOrmModule.forRootAsync({
    useFactory: (configDatabaseService: ConfigDatabaseService) => ({
        type: 'mysql',
        host: configDatabaseService.DbHost,
        port: configDatabaseService.DbPort,
        username: configDatabaseService.DbUser,
        password: configDatabaseService.DbPassword,
        database: configDatabaseService.DbDatabase,
        entities: [__dirname + '/entities/*{.ts,.js}'],
        // entities: [Message, Recipient, Lead],
        autoLoadEntities: true,
        synchronize: false,
        // logging: false,
        // migrations: [],
        // subscribers: [],
        /*extra: {
            trustServerCertificate: true
        }*/
    }),
    imports: [ConfigurationModule],
    inject: [ConfigDatabaseService],
});