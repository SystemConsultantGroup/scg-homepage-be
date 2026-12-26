import { IsInt, IsOptional, IsPositive, IsString } from "class-validator";
import { PageQuery } from "../../../common/dtos/pagination.dto";

export class ActivityPageQuery extends PageQuery {
  @IsOptional()
  @IsInt()
  @IsPositive()
  year?: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  userId?: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  categoryId?: number;

  @IsOptional()
  @IsString()
  search?: string;
}
