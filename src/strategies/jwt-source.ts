import { JwtModule } from "@nestjs/jwt";
import { ConfigJwtService } from "src/config/config-jwt.service";
import { ConfigurationModule } from "src/config/configuration.module";

export default JwtModule.registerAsync({
    useFactory: (configJwtService: ConfigJwtService) => ({
        secret: configJwtService.JwtSecret,
        signOptions: {
            expiresIn: configJwtService.JwtExpire
        }
    }),
    inject: [ConfigJwtService],
    imports: [ConfigurationModule]
})