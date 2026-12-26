import { HttpException, HttpStatus } from "@nestjs/common";
import { EntityTarget } from "typeorm";

export class EntityNotFoundException extends HttpException {
  constructor(identifier: number | string, entity: EntityTarget<any>) {
    super(
      {
        code: "C001",
        message: "Entity not found",
        error: {
          entity: String(entity["name"]),
          identifier: identifier,
        },
      },
      HttpStatus.NOT_FOUND
    );
  }
}
