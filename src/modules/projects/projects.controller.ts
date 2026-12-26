import { Controller, Get, Param, ParseIntPipe, Query } from "@nestjs/common";
import { Page } from "../../common/dtos/pagination.dto";
import { ProjectPageQuery } from "./dtos/project-page-query.dto";
import { ProjectPageDto } from "./dtos/project-page.dto";
import { ProjectResponseDto } from "./dtos/project-response.dto";
import { ProjectsService } from "./projects.service";

@Controller("projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async findAll(@Query() projectPageQuery: ProjectPageQuery) {
    const [projects, count] = await this.projectsService.findAll(
      projectPageQuery
    );
    const options = await this.projectsService.getOptions();

    const page = new Page(
      projectPageQuery.pageNumber,
      projectPageQuery.pageSize,
      count,
      projects
    );
    return new ProjectPageDto(page, options);
  }

  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return new ProjectResponseDto(await this.projectsService.findOne(id));
  }
}
