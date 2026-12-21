import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { DataSource } from 'typeorm';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: DataSource, useValue: { query: vi.fn().mockResolvedValue([{ '?column?': 1 }]) } },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('health', () => {
    it('should report db connected', async () => {
      await expect(appController.health()).resolves.toEqual({ status: 'ok', db: 'connected' });
    });
  });
});
