import { IsEnum, IsInt, IsOptional, IsPositive } from "class-validator";
import { PhotoType } from "../enums/photo.enum";

export class PhotoDto {
  @IsOptional()
  @IsEnum(PhotoType)
  type?: PhotoType;

  @IsOptional()
  @IsInt()
  @IsPositive()
  id?: number;
}
