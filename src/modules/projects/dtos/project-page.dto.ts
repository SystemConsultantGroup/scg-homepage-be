import { Page } from "src/common/dtos/pagination.dto";
import { Stack } from "../../stacks/entities/stack.entity";
import { Project } from "../entities/project.entity";
import { ProjectClient, ProjectStatus } from "../enums/project.enum";
import { ProjectResponseDto } from "./project-response.dto";

export class ProjectPageDto extends Page<ProjectResponseDto> {
  metaData: ProjectMetaData;

  constructor(page: Page<Project>, options: ProjectMetaData) {
    super(
      page.pageNumber,
      page.pageSize,
      page.totalCount,
      page.contents.map((project) => new ProjectResponseDto(project))
    );
    this.metaData = options;
  }
}

export class ProjectMetaData {
  years: number[];
  statuses: ProjectStatus[];
  clients: ProjectClient[];
  stacks: StackDto[];

  constructor(
    years: number[],
    statuses: ProjectStatus[],
    clients: ProjectClient[],
    stacks: StackDto[]
  ) {
    this.years = years;
    this.statuses = statuses;
    this.clients = clients;
    this.stacks = stacks;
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
