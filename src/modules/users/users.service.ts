import { Injectable } from "@nestjs/common";
import { EntityNotFoundException } from "src/common/exceptions/entity-not-found.exception";
import { Brackets, DataSource } from "typeorm";
import { Major } from "../majors/entities/major.entity";
import { Stack } from "../stacks/entities/stack.entity";
import { UserPageQueryDto } from "./dtos/user-page-query.dto";
import { UserMetaData } from "./dtos/user-page.dto";
import { User } from "./entities/user.entity";

@Injectable()
export class UsersService {
  constructor(private readonly dataSource: DataSource) {}

  async getOptions() {
    const generations = (
      await this.dataSource.manager
        .createQueryBuilder(User, "user")
        .select("user.generation")
        .where("user.isPrivate = :value", { value: false })
        .distinct()
        .orderBy("user.generation")
        .getRawMany()
    ).map((value) => value["user_generation"]);

    const stacks = await this.dataSource.manager
      .createQueryBuilder(Stack, "stack")
      .select(["stack.id", "stack.name"])
      .getMany();

    const majors = await this.dataSource.manager
      .createQueryBuilder(Major, "major")
      .select(["major.id", "major.name"])
      .getMany();

    return new UserMetaData(generations, stacks, majors);
  }

  async findAll(userPageQuery: UserPageQueryDto) {
    const qb = this.dataSource.manager
      .createQueryBuilder(User, "user")
      .leftJoinAndSelect("user.photo", "photo")
      .leftJoinAndSelect("user.userMajors", "userMajor")
      .leftJoinAndSelect("userMajor.major", "major")
      .leftJoinAndSelect("user.userStacks", "userStack")
      .leftJoinAndSelect("userStack.stack", "stack")
      .where("user.isPrivate = :value", { value: false })
      .orderBy({
        "user.generation": "DESC",
        "user.name": "ASC",
      })
      .skip(userPageQuery.getOffset())
      .take(userPageQuery.getLimit());

    if (userPageQuery.isActive !== undefined) {
      qb.andWhere("user.isActive = :isActive", {
        isActive: userPageQuery.isActive,
      });
    }

    if (userPageQuery.generation) {
      qb.andWhere("user.generation = :generation", {
        generation: userPageQuery.generation,
      });
    }

    if (userPageQuery.stackId) {
      qb.andWhere("stack.id = :stackId", {
        stackId: userPageQuery.stackId,
      });
    }

    if (userPageQuery.majorId) {
      qb.andWhere("major.id = :majorId", {
        majorId: userPageQuery.majorId,
      });
    }

    if (userPageQuery.search) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where("user.name like :name", {
            name: `%${userPageQuery.search}%`,
          }).orWhere("user.introduction like :introduction", {
            introduction: `%${userPageQuery.search}%`,
          });
        })
      );
    }

    return qb.getManyAndCount();
  }

  async findOne(id: number) {
    const user = await this.dataSource.manager.findOne(User, {
      relations: {
        photo: true,
        userMajors: {
          major: true,
        },
        userStacks: {
          stack: true,
        },
        links: true,
      },
      where: { id: id, isPrivate: false },
    });

    if (!user) {
      throw new EntityNotFoundException(id, User);
    }

    return user;
  }
}
