import { PhotoUrlUtil } from "../../../common/utils/photo-url.util";
import { Link } from "../entities/link.entity";
import { UserMajor } from "../entities/user-major.entity";
import { UserStack } from "../entities/user-stack.entity";
import { User } from "../entities/user.entity";
import { LinkType } from "../enums/link.enum";
import { UserPosition, UserStatus } from "../enums/user.enum";

export class UserResponseDto {
  id: number;
  name: string;
  email: string;
  generation: number;
  introduction: string;
  position: UserPosition;
  status: UserStatus;
  isActive: boolean;
  isAdvisory: boolean;
  isPrivate: boolean;
  photoUrl: string;
  links?: LinkResponseDto[];
  majors?: MajorResponseDto[];
  stacks?: StackResponseDto[];

  constructor(user: User) {
    this.id = user.id;
    this.name = user.name;
    this.email = user.email;
    this.position = user.position;
    this.generation = user.generation;
    this.introduction = user.introduction;
    this.status = user.status;
    this.isActive = user.isActive;
    this.isAdvisory = user.isAdvisory;
    this.isPrivate = user.isPrivate;
    this.photoUrl = PhotoUrlUtil.toMinioUrl(user.photo?.key);
    this.links =
      user.links && user.links.map((link) => new LinkResponseDto(link));
    this.majors =
      user.userMajors &&
      user.userMajors.map((userMajor) => new MajorResponseDto(userMajor));
    this.stacks =
      user.userStacks &&
      user.userStacks.map((userStack) => new StackResponseDto(userStack));
  }
}

class LinkResponseDto {
  id: number;
  url: string;
  type: LinkType;

  constructor(link: Link) {
    this.id = link.id;
    this.url = link.url;
    this.type = link.type;
  }
}

class MajorResponseDto {
  id: number;
  name: string;
  isMajor: boolean;

  constructor(userMajor: UserMajor) {
    this.id = userMajor.major.id;
    this.name = userMajor.major.name;
    this.isMajor = userMajor.isMajor;
  }
}

class StackResponseDto {
  id: number;
  name: string;

  constructor(userStack: UserStack) {
    this.id = userStack.stack.id;
    this.name = userStack.stack.name;
  }
}
