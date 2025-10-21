import { Test, TestingModule } from '@nestjs/testing';
import { ConfigJwtService } from './config-jwt.service';

describe('ConfigJwtService', () => {
  let service: ConfigJwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConfigJwtService],
    }).compile();

    service = module.get<ConfigJwtService>(ConfigJwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
