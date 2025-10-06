import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exercise } from './entities/exercise.entity';

@Injectable()
export class ExercisesService {
  constructor(
    @InjectRepository(Exercise)
    private exercisesRepository: Repository<Exercise>,
  ) {}

  findAll(): Promise<Exercise[]> {
    return this.exercisesRepository.find();
  }

  async create(payload: Partial<Exercise>): Promise<Exercise> {
    const entity = this.exercisesRepository.create(payload as any);
    const saved = await this.exercisesRepository.save(entity as any);
    return saved as Exercise;
  }

  async findOne(id: number): Promise<Exercise | null> {
    return this.exercisesRepository.findOne({ where: { id } });
  }

  async update(id: number, patch: Partial<Exercise>): Promise<Exercise> {
    const toUpdate = await this.exercisesRepository.preload({ id, ...(patch as any) });
    if (!toUpdate) throw new NotFoundException(`Exercise ${id} not found`);
    const saved = await this.exercisesRepository.save(toUpdate as any);
    return saved as Exercise;
  }

  async remove(id: number): Promise<void> {
    const res = await this.exercisesRepository.delete(id);
    if (res.affected === 0) throw new NotFoundException(`Exercise ${id} not found`);
  }
}
