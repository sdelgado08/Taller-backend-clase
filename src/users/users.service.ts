import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  findByName(name: string): Promise<User[]> {
    // partial match using SQL LIKE
    return this.usersRepository.find({ where: { name: Like(`%${name}%`) } });
  }

  findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async create(user: Partial<User>): Promise<User> {
    const entity = this.usersRepository.create(user as any);
    const saved = await this.usersRepository.save(entity as any);
    return saved as User;
  }

  async update(id: number, patch: Partial<User>): Promise<User> {
    const toUpdate = await this.usersRepository.preload({ id, ...(patch as any) });
    if (!toUpdate) throw new NotFoundException(`User ${id} not found`);
    const saved = await this.usersRepository.save(toUpdate as any);
    return saved as User;
  }

  async remove(id: number): Promise<void> {
    const res = await this.usersRepository.delete(id);
    if (res.affected === 0) throw new NotFoundException(`User ${id} not found`);
  }
}
