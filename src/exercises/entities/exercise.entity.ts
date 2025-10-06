import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { DailyRoutine } from '../../routines/entities/daily-routine.entity';

@Entity()
export class Exercise {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  durationMinutes?: number;

  @ManyToMany(() => DailyRoutine, (daily: DailyRoutine) => daily.exercises)
  dailyRoutines: DailyRoutine[];
}
