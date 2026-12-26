import { Page } from "../../../common/dtos/pagination.dto";
import { PhotoUrlUtil } from "../../../common/utils/photo-url.util";
import { Category } from "../../categories/entites/category.entity";
import { Activity } from "../entities/activity.entity";
import { ActivityResponseDto } from "./activity-response.dto";

export class ActivityPageDto extends Page<ActivityResponseDto> {
  metaData: ActivityMetaData;

  constructor(page: Page<Activity>, options: ActivityMetaData) {
    super(
      page.pageNumber,
      page.pageSize,
      page.totalCount,
      page.contents.map((activity) => new ActivityResponseDto(activity))
    );
    this.metaData = options;
  }
}

export class ActivityMetaData {
  years: number[];
  categories: CategoryDto[];

  constructor(years: number[], categories: CategoryDto[]) {
    this.years = years;
    this.categories = categories;
  }
}

class CategoryDto {
  id: number;
  name: string;
  photoUrl?: string;

  constructor(category: Category) {
    this.id = category.id;
    this.name = category.name;
    this.photoUrl = PhotoUrlUtil.toMinioUrl(category.photo?.key);
  }
}
