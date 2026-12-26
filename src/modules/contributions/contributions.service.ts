import { HttpService } from "@nestjs/axios";
import { ConfigService } from "@nestjs/config";
import { Injectable } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { EntityNotFoundException } from "src/common/exceptions/entity-not-found.exception";
import { Between, DataSource } from "typeorm";
import { DateUtil } from "../../common/utils/date.util";
import { User } from "../users/entities/user.entity";
import { Contribution } from "./entities/contribution.entity";

const TIME_ZONE = "Asia/Seoul";
const MAX_PAGES = 1000;

function aggregateContributionsByDate(
  contributions: Array<Pick<Contribution, "createdAt" | "organizationId">>,
  organizationId: number
) {
  // internal: 내부(SCG) repository에 대한 기여, external: 외부 repository에 대한 기여
  const result: Record<string, { internal: number; external: number }> = {};

  for (const contribution of contributions) {
    const koreanDate = DateUtil.getZonedDateString(
      contribution.createdAt,
      TIME_ZONE
    );

    if (!result[koreanDate]) {
      result[koreanDate] = { internal: 0, external: 0 };
    }

    if (contribution.organizationId === organizationId) {
      result[koreanDate].internal += 1;
    } else {
      result[koreanDate].external += 1;
    }
  }

  return result;
}

@Injectable()
export class ContributionsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly httpService: HttpService,
    private readonly configService: ConfigService
  ) {}

  async findAll(userId: number, now: Date = new Date()) {
    const user = await this.dataSource.manager.findOneBy(User, { id: userId });
    if (!user) {
      throw new EntityNotFoundException(userId, User);
    }

    const yesterdayMidnight = DateUtil.getZonedEndOfDay(
      DateUtil.addDays(now, -1),
      TIME_ZONE
    );
    const lastYearTwoDaysAgoMidnight = DateUtil.getZonedEndOfDay(
      DateUtil.addYears(DateUtil.addDays(now, -2), -1),
      TIME_ZONE
    );

    const contributions = await this.dataSource.manager.find(Contribution, {
      where: {
        user: { id: user.id },
        createdAt: Between(lastYearTwoDaysAgoMidnight, yesterdayMidnight),
      },
      order: {
        createdAt: "ASC",
      },
    });

    return aggregateContributionsByDate(
      contributions,
      this.configService.get<number>("contributions.scgOrganizationId")
    );
  }

  // deprecated: earlier version of findAll, kept for backward compatibility
  async findInternalContributions(userId: number, now: Date = new Date()) {
    const user = await this.dataSource.manager.findOneBy(User, { id: userId });
    if (!user) {
      throw new EntityNotFoundException(userId, User);
    }

    const yesterdayMidnight = DateUtil.getZonedEndOfDay(
      DateUtil.addDays(now, -1),
      TIME_ZONE
    );
    const lastYearTwoDaysAgoMidnight = DateUtil.getZonedEndOfDay(
      DateUtil.addYears(DateUtil.addDays(now, -2), -1),
      TIME_ZONE
    );

    const contributions = await this.dataSource.manager.find(Contribution, {
      where: {
        user: { id: user.id },
        organizationId: this.configService.get<number>(
          "contributions.scgOrganizationId"
        ),
        createdAt: Between(lastYearTwoDaysAgoMidnight, yesterdayMidnight),
      },
      order: {
        createdAt: "ASC",
      },
    });

    const result = {};
    for (const contribution of contributions) {
      const koreanDate = DateUtil.getZonedDateString(
        contribution.createdAt,
        TIME_ZONE
      );
      if (koreanDate in result) {
        result[koreanDate] += 1;
      } else {
        result[koreanDate] = 1;
      }
    }

    return result;
  }

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT, { timeZone: TIME_ZONE })
  async update(now: Date = new Date()) {
    const threeDaysAgo = DateUtil.addDays(now, -3);

    const users = await this.dataSource.manager.find(User, {
      select: {
        id: true,
        githubId: true,
      },
    });

    // update github contributions
    for (const user of users.filter((user) => user.githubId)) {
      await this.updateGithubEvents(
        user,
        DateUtil.getZonedDateString(threeDaysAgo, TIME_ZONE)
      );
    }
  }

  private async updateGithubEvents(user: User, after: string, before?: string) {
    try {
      for (let page = 1; page < MAX_PAGES; page++) {
        const { data }: { data: any[] } = await this.httpService.axiosRef.get(
          `/users/${user.githubId}/events/public`,
          {
            baseURL: "https://api.github.com",
            headers: {
              Accept: "application/vnd.github+json",
              "X-GitHub-Api-Version": "2026-03-10",
            },
            params: {
              after,
              before,
              per_page: 100,
              page,
            },
          }
        );

        if (!data.length) {
          break;
        }

        const contributions = data
          .map((event) => {
            const id = Number(event["id"]);
            const createdAt = new Date(String(event["created_at"]));
            const organizationId = event["org"]?.["id"];

            if (!organizationId) {
              return null;
            }

            return this.dataSource.manager.create(Contribution, {
              gitlabId: id,
              user,
              organizationId,
              createdAt,
            });
          })
          .filter(Boolean);

        if (contributions.length > 0) {
          await this.dataSource.manager.upsert(Contribution, contributions, {
            conflictPaths: ["gitlabId"],
            skipUpdateIfNoValuesChanged: true,
          });
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        console.error(
          `Error updating contributions for user ${user.githubId}: ${error.message}`
        );
      } else {
        console.error(
          `Error updating contributions for user ${user.githubId}: ${error}`
        );
      }
    }
  }
}
