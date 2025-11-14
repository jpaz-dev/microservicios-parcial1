import { Type } from "class-transformer";
import { IsDate, IsString } from "class-validator";

export class TaskCreateDTO {
    //@IsString()
    //id: String;
    @IsString()
    description: String;
    @IsString()
    status: String;
    @IsString()
    priority: String;
    //@IsDate()
    //createDate: Date;
    @Type(() => Date)
    @IsDate()
    finalDate: Date;
    @IsString()
    categoryId: String;
}