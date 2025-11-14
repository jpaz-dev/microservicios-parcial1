import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { categories, ICategories, tasks } from 'src/data/db.data';
import { CategoryCreateDTO } from './dtos/category.create.dto';
import { CategoryUpdateDTO } from './dtos/category.update.dto';
import { v4 as uuid } from 'uuid';

@Injectable()
export class CategoriesService {
    findAll() {
        return categories;
    }


    findOne(id: String) {
        const category = categories.find(item => item.id == id);

        if(!category){
            throw new NotFoundException(`Categoria con id ${id} no encontrado`)
        }

        return category;
    }

    create(categoryCreateDTO:CategoryCreateDTO){

        const newCategory : ICategories = {
            //id: (categories.length +1).toString(),
            id: uuid(),
            ... categoryCreateDTO
        }

        categories.push(newCategory);

        return newCategory;
    }

    update(id: String, categoryUpdateDTO:CategoryUpdateDTO){
        const index = categories.findIndex(item => item.id == id);

        if(index == -1)
            throw new NotFoundException('Categoría no Encontrada');

        const category = {...categories[index], ...categoryUpdateDTO};

        categories[index] = category;

        return category;
    }

    delete(id: String){
        const index = categories.findIndex(item => item.id == id);

        // valida que sea una categoría existente
        if(index == -1)
            throw new NotFoundException('Categoría no Encontrada');
        
        const indexTask = tasks.findIndex(item => item.categoryId == id);

        // valida que la categoría no se encuentre en uso en alguna tarea
        if(indexTask !== -1)
            throw new BadRequestException('Categoría se encuentra en uso');

        categories.splice(index, 1);
        return {message: 'Categoría eliminada correctamente'};

    }
}
