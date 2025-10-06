import { Controller, Get, Post, Body, Put, Delete, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';


@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get()
  findAll() {
    return this.profilesService.findAll();
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body() payload: CreateProfileDto) {
    return this.profilesService.create(payload as any);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  update(@Param('id') id: string, @Body() patch: Partial<CreateProfileDto>) {
    return this.profilesService.update(Number(id), patch as any);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profilesService.remove(Number(id));
  }
}
