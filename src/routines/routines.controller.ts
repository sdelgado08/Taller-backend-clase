import { Controller, Get, Post, Body, Put, Delete, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { RoutinesService } from './routines.service';
import { CreateRoutineDto } from './dto/create-routine.dto';


@Controller('routines')
export class RoutinesController {
  constructor(private readonly routinesService: RoutinesService) {}

  @Get()
  findAll() {
    return this.routinesService.findAll();
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body() payload: CreateRoutineDto) {
    return this.routinesService.create(payload as any);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  update(@Param('id') id: string, @Body() patch: Partial<CreateRoutineDto>) {
    return this.routinesService.update(Number(id), patch as any);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.routinesService.remove(Number(id));
  }

  // attach exercise to routine
  @Post(':id/exercises')
  addExercise(@Param('id') id: string, @Body() body: { exerciseId: number }) {
    // clients should POST { exerciseId }
    return this.routinesService.addExercise(Number(id), { id: body.exerciseId } as any);
  }

  @Delete(':id/exercises/:exerciseId')
  removeExercise(@Param('id') id: string, @Param('exerciseId') exerciseId: string) {
    return this.routinesService.removeExercise(Number(id), Number(exerciseId));
  }
}
