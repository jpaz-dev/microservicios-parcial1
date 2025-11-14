import { PartialType } from "@nestjs/mapped-types";
import { CategoryCreateDTO } from "./category.create.dto";
import { IsString} from "class-validator";

export class CategoryUpdateDTO extends PartialType(CategoryCreateDTO){
    @IsString()
    id: String;
}