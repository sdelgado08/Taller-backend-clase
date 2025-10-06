import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Put, 
  Delete, 
  Param, 
  UsePipes, 
  ValidationPipe } from '@nestjs/common';
import { ExercisesService } from './exercises.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { UpdateExerciseDto } from './dto/update-exercise.dto';

@Controller('exercises')
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Get()
  findAll() {
    return this.exercisesService.findAll();
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body() payload: CreateExerciseDto) {
    return this.exercisesService.create(payload as any);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  update(@Param('id') id: string, @Body() patch: UpdateExerciseDto) {
    return this.exercisesService.update(Number(id), patch as any);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exercisesService.remove(Number(id));
  }
}
