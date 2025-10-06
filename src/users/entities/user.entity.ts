import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Profile } from '../../profiles/entities/profile.entity';
import { DailyRoutine } from '../../routines/entities/daily-routine.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  name?: string;

  @OneToOne(() => Profile, (profile: Profile) => profile.user, { cascade: true, eager: true })
  @JoinColumn()
  profile: Profile;

  @OneToMany(() => DailyRoutine, (daily: DailyRoutine) => daily.user, { cascade: true, eager: false })
  dailyRoutines: DailyRoutine[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
