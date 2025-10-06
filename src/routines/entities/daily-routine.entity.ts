import { Entity, 
    PrimaryGeneratedColumn, 
    Column, 
    ManyToOne, 
    ManyToMany, 
    CreateDateColumn, 
    UpdateDateColumn, 
    JoinTable } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Exercise } from '../../exercises/entities/exercise.entity';

@Entity()
export class DailyRoutine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'simple-json', nullable: true })
  schedule?: { [day: string]: number[] };

  @ManyToOne(() => User, (user: User) => user.dailyRoutines)
  user: User;

  @ManyToMany(() => Exercise, (exercise: Exercise) => exercise.dailyRoutines, { cascade: true, eager: true })
  @JoinTable()
  exercises: Exercise[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ default: false })
  completed?: boolean;
}
