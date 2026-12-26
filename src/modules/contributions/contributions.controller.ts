import { Controller, Get, ParseIntPipe, Query } from "@nestjs/common";
import { ContributionResponseDto } from "./dtos/contribution-response.dto";
import { ContributionsService } from "./contributions.service";

@Controller("contributions")
export class ContributionsController {
  constructor(private readonly contributionsService: ContributionsService) {}

  @Get("all")
  async getAllContributions(@Query("userId", ParseIntPipe) userId: number) {
    return new ContributionResponseDto(
      await this.contributionsService.findAll(userId)
    );
  }

  // deprecated: earlier version of getAllContributions, kept for backward compatibility
  @Get()
  async getInternalContributions(
    @Query("userId", ParseIntPipe) userId: number
  ) {
    return this.contributionsService.findInternalContributions(userId);
  }
}
