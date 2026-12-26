import { Injectable } from "@nestjs/common";
import { EntityNotFoundException } from "src/common/exceptions/entity-not-found.exception";
import { Brackets, DataSource } from "typeorm";
import { DateUtils } from "typeorm/util/DateUtils";
import { Category } from "../categories/entites/category.entity";
import { ActivityPageQuery } from "./dtos/activity-page-query.dto";
import { ActivityMetaData } from "./dtos/activity-page.dto";
import { Activity } from "./entities/activity.entity";

@Injectable()
export class ActivitiesService {
  constructor(private readonly dataSource: DataSource) {}

  async getOptions() {
    const years = (
      await this.dataSource.manager
        .createQueryBuilder(Activity, "activity")
        .select("YEAR(activity.startDate)", "year")
        .distinct()
        .orderBy("year")
        .getRawMany()
    ).map((value) => value["year"]);

    const categories = await this.dataSource.manager
      .createQueryBuilder(Category, "category")
      .select(["category.id", "category.name"])
      .getMany();

    return new ActivityMetaData(years, categories);
  }

  async findAll(activityPageQuery: ActivityPageQuery) {
    const qb = this.dataSource.manager
      .createQueryBuilder(Activity, "activity")
      .leftJoinAndSelect("activity.category", "category")
      .leftJoinAndSelect("category.photo", "categoryPhoto")
      .leftJoinAndSelect("activity.activityUsers", "activityUser")
      .leftJoinAndSelect("activityUser.user", "user")
      .leftJoinAndSelect("user.photo", "userPhoto")
      .where("activity.isPrivate = :value", { value: false })
      .orderBy({
        "activity.startDate": "DESC",
        "activity.endDate": "DESC",
      })
      .skip(activityPageQuery.getOffset())
      .take(activityPageQuery.getLimit());

    if (activityPageQuery.userId) {
      qb.andWhere("user.id = :userId", {
        userId: activityPageQuery.userId,
      });
    }

    if (activityPageQuery.year) {
      qb.andWhere("activity.startDate BETWEEN :begin AND :end", {
        begin: DateUtils.mixedDateToDateString(
          new Date(activityPageQuery.year, 0, 1)
        ),
        end: DateUtils.mixedDateToDateString(
          new Date(activityPageQuery.year, 11, 31)
        ),
      });
    }

    if (activityPageQuery.categoryId) {
      qb.andWhere("category.id = :categoryId", {
        categoryId: activityPageQuery.categoryId,
      });
    }

    if (activityPageQuery.search) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where("activity.name like :name", {
            name: `%${activityPageQuery.search}%`,
          }).orWhere("activity.content like :content", {
            content: `%${activityPageQuery.search}%`,
          });
        })
      );
    }

    return qb.getManyAndCount();
  }

  async findOne(id: number) {
    const activity = await this.dataSource.manager.findOne(Activity, {
      relations: {
        category: {
          photo: true,
        },
        activityUsers: {
          user: {
            photo: true,
          },
        },
      },
      where: { id: id, isPrivate: false },
    });

    if (!activity) {
      throw new EntityNotFoundException(id, Activity);
    }

    return activity;
  }
}
