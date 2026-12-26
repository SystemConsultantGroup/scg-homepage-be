import { Controller, Get, Param, ParseIntPipe, Query } from "@nestjs/common";
import { Page } from "../../common/dtos/pagination.dto";
import { ActivitiesService } from "./activities.service";
import { ActivityPageQuery } from "./dtos/activity-page-query.dto";
import { ActivityPageDto } from "./dtos/activity-page.dto";
import { ActivityResponseDto } from "./dtos/activity-response.dto";

@Controller("activities")
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Get()
  async findAll(@Query() activityPageQuery: ActivityPageQuery) {
    const [activities, count] = await this.activitiesService.findAll(
      activityPageQuery
    );
    const options = await this.activitiesService.getOptions();

    const page = new Page(
      activityPageQuery.pageNumber,
      activityPageQuery.pageSize,
      count,
      activities
    );
    return new ActivityPageDto(page, options);
  }

  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return new ActivityResponseDto(await this.activitiesService.findOne(id));
  }
}
