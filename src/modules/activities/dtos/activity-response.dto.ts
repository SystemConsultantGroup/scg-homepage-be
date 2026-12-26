import { PhotoUrlUtil } from "../../../common/utils/photo-url.util";
import { Category } from "../../categories/entites/category.entity";
import { ActivityUser } from "../entities/activity-user.entity";
import { Activity } from "../entities/activity.entity";

export class ActivityResponseDto {
  id: number;
  name: string;
  startDate: Date;
  endDate: Date;
  content: string;
  category: CategoryDto;
  users: UserDto[];

  constructor(activity: Activity) {
    this.id = activity.id;
    this.name = activity.name;
    this.startDate = activity.startDate;
    this.endDate = activity.endDate;
    this.content = activity.content;
    this.category = new CategoryDto(activity.category);
    this.users = activity.activityUsers.map(
      (activityUser) => new UserDto(activityUser)
    );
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

class UserDto {
  id: number;
  name: string;
  photoUrl?: string;

  constructor(activityUser: ActivityUser) {
    this.id = activityUser.user.id;
    this.name = activityUser.user.name;
    this.photoUrl = PhotoUrlUtil.toMinioUrl(activityUser.user.photo?.key);
  }
}
