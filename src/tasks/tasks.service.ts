import { Injectable } from '@nestjs/common';
import { ITasks, tasks } from 'src/data/db.data';
import { TaskCreateDTO } from './dtos/task.create.dto';

@Injectable()
export class TasksService {
    findAll(){
        return tasks;
    }

    create(taskCreateDTO:TaskCreateDTO){

        const newTask : ITasks = {
            id: (tasks.length +1).toString(),
            description: taskCreateDTO.description,
            status: taskCreateDTO.status,
            priority: taskCreateDTO.priority,
            createDate: new Date(),
            finalDate: taskCreateDTO.finalDate,
            categoryId: taskCreateDTO.categoryId 
        }

        tasks.push(newTask);

        return newTask;
    }

}

/*
    id: String;
    description: String;
    status: String;
    priority: String;
    createDate: Date;
    finalDate: Date;
    categoryId: String;
*/