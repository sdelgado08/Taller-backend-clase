import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  age?: number;

  @Column({ nullable: true })
  heightCm?: number;

  @Column({ nullable: true })
  weightKg?: number;

  @OneToOne(() => User, (user) => user.profile)
  user: User;
}
