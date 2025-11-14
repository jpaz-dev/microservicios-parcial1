import { Body, Controller, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ITasks } from 'src/data/db.data';
import { TaskCreateDTO } from './dtos/task.create.dto';

@Controller('tasks')
export class TasksController {
    constructor(private readonly service: TasksService){}

    @Get()
    findAll(): ITasks[] {
            return this.service.findAll();
        }

    @Post()
    create(@Body() taskCreateDTO:TaskCreateDTO){
        return this.service.create(taskCreateDTO);
    }

}

