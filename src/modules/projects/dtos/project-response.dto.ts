import { PhotoUrlUtil } from "../../../common/utils/photo-url.util";
import { ProjectStack } from "../entities/project-stack.entity";
import { ProjectUser } from "../entities/project-user.entity";
import { Project } from "../entities/project.entity";
import { ProjectClient } from "../enums/project.enum";

export class ProjectResponseDto {
  id: number;
  name: string;
  content: string;
  url: string;
  startDate: Date;
  endDate: Date;
  status: string;
  client: ProjectClient;
  users: UserDto[];
  stacks: StackDto[];
  photoUrl: string;

  constructor(project: Project) {
    this.id = project.id;
    this.name = project.name;
    this.content = project.content;
    this.url = project.url;
    this.startDate = project.startDate;
    this.endDate = project.endDate;
    this.status = project.status;
    this.client = project.client;
    this.photoUrl = PhotoUrlUtil.toMinioUrl(project.photo?.key);

    this.users = project.projectUsers.map(
      (projectUser) => new UserDto(projectUser)
    );

    this.stacks = project.projectStacks.map(
      (projectStack) => new StackDto(projectStack)
    );
  }
}

class UserDto {
  id: number;
  name: string;
  role: string;
  photoUrl?: string;

  constructor(projectUser: ProjectUser) {
    this.id = projectUser.user.id;
    this.name = projectUser.user.name;
    this.role = projectUser.role;
    this.photoUrl = PhotoUrlUtil.toMinioUrl(projectUser.user.photo?.key);
  }
}

class StackDto {
  id: number;
  name: string;

  constructor(projectStack: ProjectStack) {
    this.id = projectStack.stack.id;
    this.name = projectStack.stack.name;
  }
}
