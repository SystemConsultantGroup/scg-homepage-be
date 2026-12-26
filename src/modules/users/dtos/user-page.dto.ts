import { Page } from "../../../common/dtos/pagination.dto";
import { Major } from "../../majors/entities/major.entity";
import { Stack } from "../../stacks/entities/stack.entity";
import { User } from "../entities/user.entity";
import { UserResponseDto } from "./user-response.dto";

export class UserPageDto extends Page<UserResponseDto> {
  metaData: UserMetaData;

  constructor(page: Page<User>, options: UserMetaData) {
    super(
      page.pageNumber,
      page.pageSize,
      page.totalCount,
      page.contents.map((user) => new UserResponseDto(user))
    );
    this.metaData = options;
  }
}

export class UserMetaData {
  generations: number[];
  stacks: StackDto[];
  majors: MajorDto[];

  constructor(generations: number[], stacks: StackDto[], majors: MajorDto[]) {
    this.generations = generations;
    this.stacks = stacks;
    this.majors = majors;
  }
}

class StackDto {
  id: number;
  name: string;

  constructor(stack: Stack) {
    this.id = stack.id;
    this.name = stack.name;
  }
}

class MajorDto {
  id: number;
  name: string;

  constructor(major: Major) {
    this.id = major.id;
    this.name = major.name;
  }
}
