import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoutinesService, RoutinesController } from './index';
import { DailyRoutine } from './entities/daily-routine.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DailyRoutine])],
  controllers: [RoutinesController],
  providers: [RoutinesService],
  exports: [RoutinesService],
})
export class RoutinesModule {}
