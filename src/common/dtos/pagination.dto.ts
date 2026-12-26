import { Type } from "class-transformer";
import { IsInt, IsPositive } from "class-validator";

export class Page<T> {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPage: number;
  contents: T[];

  constructor(
    pageNumber: number,
    pageSize: number,
    totalCount: number,
    contents: T[]
  ) {
    this.pageNumber = pageNumber;
    this.pageSize = pageSize;
    this.totalCount = totalCount;
    this.totalPage = Math.ceil(totalCount / pageSize);
    this.contents = contents;
  }
}

export class PageQuery {
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  pageNumber: number;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  pageSize: number;

  getOffset(): number {
    return (+this.pageNumber - 1) * +this.pageSize;
  }

  getLimit(): number {
    return +this.pageSize;
  }
}
