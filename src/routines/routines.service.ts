import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DailyRoutine } from './entities/daily-routine.entity';
import { Exercise } from '../exercises/entities/exercise.entity';

@Injectable()
export class RoutinesService {
  constructor(
  @InjectRepository(DailyRoutine)
  private routinesRepository: Repository<DailyRoutine>,
  ) {}

  findAll(): Promise<DailyRoutine[]> {
    return this.routinesRepository.find({ relations: ['exercises'] });
  }

  async create(payload: Partial<DailyRoutine>): Promise<DailyRoutine> {
    const entity = this.routinesRepository.create(payload as any);
    const saved = await this.routinesRepository.save(entity as any);
    return saved as DailyRoutine;
  }

  async findOne(id: number): Promise<DailyRoutine | null> {
    return this.routinesRepository.findOne({ where: { id }, relations: ['exercises'] });
  }

  async findByUser(userId: number): Promise<DailyRoutine[]> {
    return this.routinesRepository.find({ where: { user: { id: userId } }, relations: ['exercises'] });
  }

  async findFiltered(filter: { dayOfWeek?: string; completed?: boolean; userId?: number }): Promise<DailyRoutine[]> {
    const qb = this.routinesRepository.createQueryBuilder('routine').leftJoinAndSelect('routine.exercises', 'exercise');
    if (filter.userId) qb.andWhere('routine.userId = :userId', { userId: filter.userId });
    if (typeof filter.completed === 'boolean') qb.andWhere('routine.completed = :completed', { completed: filter.completed });
    if (filter.dayOfWeek) qb.andWhere("routine.schedule LIKE :day", { day: `%\"${filter.dayOfWeek}\"%` });
    return qb.getMany();
  }

  async update(id: number, patch: Partial<DailyRoutine>): Promise<DailyRoutine> {
    const toUpdate = await this.routinesRepository.preload({ id, ...(patch as any) });
    if (!toUpdate) throw new NotFoundException(`Routine ${id} not found`);
    const saved = await this.routinesRepository.save(toUpdate as any);
    return saved as DailyRoutine;
  }

  async remove(id: number): Promise<void> {
    const res = await this.routinesRepository.delete(id);
    if (res.affected === 0) throw new NotFoundException(`Routine ${id} not found`);
  }

  // add/remove exercises to a routine
  async addExercise(routineId: number, exercise: Exercise): Promise<DailyRoutine> {
    const routine = await this.routinesRepository.findOne({ where: { id: routineId }, relations: ['exercises'] });
    if (!routine) throw new NotFoundException(`Routine ${routineId} not found`);
    routine.exercises = routine.exercises || [];
    routine.exercises.push(exercise);
    const saved = await this.routinesRepository.save(routine as any);
    return saved as DailyRoutine;
  }

  async removeExercise(routineId: number, exerciseId: number): Promise<DailyRoutine> {
    const routine = await this.routinesRepository.findOne({ where: { id: routineId }, relations: ['exercises'] });
    if (!routine) throw new NotFoundException(`Routine ${routineId} not found`);
    routine.exercises = (routine.exercises || []).filter((ex) => ex.id !== exerciseId);
    const saved = await this.routinesRepository.save(routine as any);
    return saved as DailyRoutine;
  }

  async markComplete(id: number): Promise<DailyRoutine> {
    const routine = await this.routinesRepository.findOne({ where: { id } });
    if (!routine) throw new NotFoundException(`Routine ${id} not found`);
    routine.completed = true;
    const saved = await this.routinesRepository.save(routine as any);
    return saved as DailyRoutine;
  }
}
