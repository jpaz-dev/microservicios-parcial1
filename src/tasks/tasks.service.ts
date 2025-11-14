import { Injectable, NotFoundException } from '@nestjs/common';
import { categories, ITasks, tasks } from 'src/data/db.data';
import { TaskCreateDTO } from './dtos/task.create.dto';
import { TaskUpdateDTO, TaskUpdateStatusDTO } from './dtos/task.update.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class TasksService {
    findAll(){
        return tasks;
    }

    findForStatus(status: String) {
        const taskStatus = tasks.find(item => item.status == status);

        if(!taskStatus){
            throw new NotFoundException(`No hay tareas con el estado ${status}`)
        }

        return taskStatus;
    }

    findForPriority(priority: String) {
        const taskPriority = tasks.find(item => item.priority == priority);

        if(!taskPriority){
            throw new NotFoundException(`No hay tareas con la prioridad ${priority}`)
        }

        return taskPriority;
    }

    findForCategory(categoryId: String) {
        const category = categories.find(item => item.id == categoryId)
        const taskCategory = tasks.find(item => item.categoryId == categoryId);

        if(!category){
            throw new NotFoundException(`El id de Categoría ${categoryId} ingresado no es válido`)
        }

        if(!taskCategory){
            throw new NotFoundException(`No hay tareas de la Categoría ${category?.name}`)
        }

        return taskCategory;
    }

    create(taskCreateDTO:TaskCreateDTO){

        const newTask : ITasks = {
            //id: (tasks.length +1).toString(),
            id: uuid(),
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

    update(id: String, taskUpdateDTO:TaskUpdateDTO){
        const index = tasks.findIndex(item => item.id == id);

        if(index == -1)
            throw new NotFoundException('Tarea no Encontrada');

        const task = {...tasks[index], ...taskUpdateDTO};

        tasks[index] = task;

        return task;
    }

    updateStatus(id: String, taskUpdateStatusDTO:TaskUpdateStatusDTO){
        const index = tasks.findIndex(item => item.id == id);

        if(index == -1)
            throw new NotFoundException('Tarea no Encontrada');

        const task = {...tasks[index], ...taskUpdateStatusDTO};

        tasks[index] = task;

        return task;
    }

    delete(id: String){
        const index = tasks.findIndex(item => item.id == id);

        if(index == -1)
            throw new NotFoundException('Tarea no Encontrada');

        tasks.splice(index, 1);
        return {message: 'Tarea eliminada correctamente'};

    }

}
