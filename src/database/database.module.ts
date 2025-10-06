import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from '../users/entities/user.entity';
import { Profile } from '../profiles/entities/profile.entity';
import { DailyRoutine } from '../routines/entities/daily-routine.entity';
import { Exercise } from '../exercises/entities/exercise.entity';

@Module({
	imports: [
		ConfigModule,
		TypeOrmModule.forRootAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => ({
				type: 'sqlite',
				database: configService.get<string>('DATABASE_PATH') || 'fitness.db',
				entities: [User, Profile, DailyRoutine, Exercise],
				synchronize: true,
				logging: false,
			}),
		}),
	],
	exports: [TypeOrmModule],
})
export class DatabaseModule {}
