import { PartialType } from "@nestjs/mapped-types";
import { TaskCreateDTO } from "./task.create.dto";
import { IsString } from "class-validator";

export class TaskUpdateDTO extends PartialType(TaskCreateDTO){
    @IsString()
    id: String;
}

export class TaskUpdateStatusDTO {
    @IsString()
    id: String;
    @IsString()
    status: String;
}