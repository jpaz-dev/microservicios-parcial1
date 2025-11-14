import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ITasks } from 'src/data/db.data';
import { TaskCreateDTO } from './dtos/task.create.dto';
import { TaskUpdateDTO, TaskUpdateStatusDTO } from './dtos/task.update.dto';

@Controller('tasks')
export class TasksController {
    constructor(private readonly service: TasksService){}

    @Get()
    findAll(): ITasks[] {
            return this.service.findAll();
        }

    @Get('status/:status')
    findForStatus(@Param('status') status: String) {
        const taskStatus = this.service.findForStatus(status);

        return taskStatus;

    }

    @Get('priority/:priority')
    findForPriority(@Param('priority') priority: String) {
        const taskPriority = this.service.findForPriority(priority);

        return taskPriority;

    }

    @Get('category/:category')
    findForCategory(@Param('category') category: String) {
        const taskCategory = this.service.findForCategory(category);

        return taskCategory;

    }

    @Post()
    create(@Body() taskCreateDTO:TaskCreateDTO){
        return this.service.create(taskCreateDTO);
    }

    @Patch(':id')
    update(
        @Param('id') id: String, 
        @Body() taskUpdateDTO:TaskUpdateDTO){

            return this.service.update(id, taskUpdateDTO);
        }

    @Patch(':id')
    updateStatus(
        @Param('id') id: String, 
        @Body() taskUpdateStatusDTO:TaskUpdateStatusDTO){

            return this.service.updateStatus(id, taskUpdateStatusDTO);
        }

    @Delete(':id')
    delete (@Param('id') id: String){
        return this.service.delete(id);
    }

}

