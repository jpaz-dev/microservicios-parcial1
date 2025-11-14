import { Injectable, NotFoundException } from '@nestjs/common';
import { categories, ICategories } from 'src/data/db.data';
import { CategoryCreateDTO } from './dtos/category.create.dto';
import { CategoryUpdateDTO } from './dtos/category.update.dto';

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
            id: (categories.length +1).toString(),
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

        if(index == -1)
            throw new NotFoundException('Categoría no Encontrada');

        categories.splice(index, 1);
        return {message: 'Categoría eliminada correctamente'};

    }
}
