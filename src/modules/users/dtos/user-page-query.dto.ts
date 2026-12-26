import { IsInt, IsNotEmpty, IsOptional, IsPositive } from "class-validator";
import { IsBoolean } from "../../../common/decorators/validation/is-boolean.decorator";
import { PageQuery } from "../../../common/dtos/pagination.dto";

export class UserPageQueryDto extends PageQuery {
  @IsOptional()
  @IsInt()
  @IsPositive()
  generation?: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  stackId?: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  majorId?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsNotEmpty()
  search?: string;
}
