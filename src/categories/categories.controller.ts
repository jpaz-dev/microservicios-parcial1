import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ICategories } from 'src/data/db.data';
import { CategoriesService } from './categories.service';
import { CategoryCreateDTO } from './dtos/category.create.dto';
import { CategoryUpdateDTO } from './dtos/category.update.dto';

@Controller('categories')
export class CategoriesController {

    constructor(private readonly service: CategoriesService){}

    @Get()
    findAll(): ICategories[] {
        return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: String) {
        const category = this.service.findOne(id);

        return category;

    }

    @Post()
    create(@Body() categoryCreateDTO:CategoryCreateDTO){
        return this.service.create(categoryCreateDTO);
    }

    @Patch(':id')
    update(
        @Param('id') id: String, 
        @Body() categoryUpdateDTO:CategoryUpdateDTO){

            return this.service.update(id, categoryUpdateDTO);
        }

    @Delete(':id')
    delete (@Param('id') id: String){
        return this.service.delete(id);
    }

}
