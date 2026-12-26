import { Controller, Get, Param, ParseIntPipe, Query } from "@nestjs/common";
import { Page } from "../../common/dtos/pagination.dto";
import { UserPageQueryDto } from "./dtos/user-page-query.dto";
import { UserPageDto } from "./dtos/user-page.dto";
import { UserResponseDto } from "./dtos/user-response.dto";
import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll(@Query() userPageQuery: UserPageQueryDto) {
    const [users, count] = await this.usersService.findAll(userPageQuery);
    const options = await this.usersService.getOptions();

    const page = new Page(
      userPageQuery.pageNumber,
      userPageQuery.pageSize,
      count,
      users
    );
    return new UserPageDto(page, options);
  }

  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return new UserResponseDto(await this.usersService.findOne(id));
  }
}
