import { Test, TestingModule } from '@nestjs/testing';
import { ConfigDatabaseService } from './config-database.service';

describe('ConfigDatabaseService', () => {
  let service: ConfigDatabaseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConfigDatabaseService],
    }).compile();

    service = module.get<ConfigDatabaseService>(ConfigDatabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
