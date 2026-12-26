import { Injectable } from "@nestjs/common";
import { EntityNotFoundException } from "src/common/exceptions/entity-not-found.exception";
import { Brackets, DataSource } from "typeorm";
import { DateUtils } from "typeorm/util/DateUtils";
import { Stack } from "../stacks/entities/stack.entity";
import { ProjectPageQuery } from "./dtos/project-page-query.dto";
import { ProjectMetaData } from "./dtos/project-page.dto";
import { Project } from "./entities/project.entity";
import { ProjectClient, ProjectStatus } from "./enums/project.enum";

@Injectable()
export class ProjectsService {
  constructor(private readonly dataSource: DataSource) {}

  async getOptions() {
    const years = (
      await this.dataSource.manager
        .createQueryBuilder(Project, "project")
        .select("YEAR(project.startDate)", "year")
        .distinct()
        .orderBy("year")
        .getRawMany()
    ).map((value) => value["year"]);

    const statuses = Object.values(ProjectStatus);

    const clients = Object.values(ProjectClient);

    const stacks = await this.dataSource.manager
      .createQueryBuilder(Stack, "stack")
      .select(["stack.id", "stack.name"])
      .getMany();

    return new ProjectMetaData(years, statuses, clients, stacks);
  }

  async findAll(projectPageQuery: ProjectPageQuery) {
    const qb = this.dataSource.manager
      .createQueryBuilder(Project, "project")
      .leftJoinAndSelect("project.photo", "projectPhoto")
      .leftJoinAndSelect("project.projectStacks", "projectStack")
      .leftJoinAndSelect("projectStack.stack", "stack")
      .leftJoinAndSelect("project.projectUsers", "projectUser")
      .leftJoinAndSelect("projectUser.user", "user")
      .leftJoinAndSelect("user.photo", "userPhoto")
      .where("project.isPrivate = :value", { value: false })
      .orderBy({
        "project.startDate": "DESC",
        "project.endDate": "DESC",
      })
      .skip(projectPageQuery.getOffset())
      .take(projectPageQuery.getLimit());

    if (projectPageQuery.userId) {
      qb.andWhere("user.id = :userId", {
        userId: projectPageQuery.userId,
      });
    }

    if (projectPageQuery.year) {
      qb.andWhere("project.startDate BETWEEN :begin AND :end", {
        begin: DateUtils.mixedDateToDateString(
          new Date(projectPageQuery.year, 0, 1)
        ),
        end: DateUtils.mixedDateToDateString(
          new Date(projectPageQuery.year, 11, 31)
        ),
      });
    }

    if (projectPageQuery.status) {
      qb.andWhere("project.status = :status", {
        status: projectPageQuery.status,
      });
    }

    if (projectPageQuery.client) {
      qb.andWhere("project.client = :client", {
        client: projectPageQuery.client,
      });
    }

    if (projectPageQuery.stackId) {
      qb.andWhere("stack.id = :stackId", {
        stackId: projectPageQuery.stackId,
      });
    }

    if (projectPageQuery.search) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where("project.name like :name", {
            name: `%${projectPageQuery.search}%`,
          }).orWhere("project.content like :content", {
            content: `%${projectPageQuery.search}%`,
          });
        })
      );
    }

    return qb.getManyAndCount();
  }

  async findOne(id: number) {
    const project = await this.dataSource.manager.findOne(Project, {
      relations: {
        photo: true,
        projectStacks: {
          stack: true,
        },
        projectUsers: {
          user: {
            photo: true,
          },
        },
      },
      where: { id: id, isPrivate: false },
    });

    if (!project) {
      throw new EntityNotFoundException(id, Project);
    }

    return project;
  }
}
