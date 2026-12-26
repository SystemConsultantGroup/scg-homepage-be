import {
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
} from "class-validator";
import { PageQuery } from "src/common/dtos/pagination.dto";
import { ProjectClient, ProjectStatus } from "../enums/project.enum";

export class ProjectPageQuery extends PageQuery {
  @IsOptional()
  @IsInt()
  @IsPositive()
  year?: number;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @IsOptional()
  @IsInt()
  @IsPositive()
  userId?: number;

  @IsOptional()
  @IsEnum(ProjectClient)
  client?: ProjectClient;

  @IsOptional()
  @IsInt()
  @IsPositive()
  stackId?: number;

  @IsOptional()
  @IsString()
  search?: string;
}
