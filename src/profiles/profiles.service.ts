import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile)
    private profilesRepository: Repository<Profile>,
  ) {}

  findAll(): Promise<Profile[]> {
    return this.profilesRepository.find();
  }

  async create(profile: Partial<Profile>): Promise<Profile> {
    const entity = this.profilesRepository.create(profile as any);
    const saved = await this.profilesRepository.save(entity as any);
    return saved as Profile;
  }

  async findOne(id: number): Promise<Profile | null> {
    return this.profilesRepository.findOne({ where: { id } });
  }

  async update(id: number, patch: Partial<Profile>): Promise<Profile> {
    const toUpdate = await this.profilesRepository.preload({ id, ...(patch as any) });
    if (!toUpdate) throw new NotFoundException(`Profile ${id} not found`);
    const saved = await this.profilesRepository.save(toUpdate as any);
    return saved as Profile;
  }

  async remove(id: number): Promise<void> {
    const res = await this.profilesRepository.delete(id);
    if (res.affected === 0) throw new NotFoundException(`Profile ${id} not found`);
  }
}
