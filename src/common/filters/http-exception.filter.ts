import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  InternalServerErrorException,
} from "@nestjs/common";
import { Response } from "express";

type ExceptionResponse = {
  code: string;
  message: string | string[];
  error?: { entity: any; identifier: number | string } | string;
  statusCode: number;
};

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const response = exception.getResponse() as ExceptionResponse;

    if (!response.code) {
      if (response.message) {
        response.code = "I001";
      }
    }

    if (!(exception instanceof HttpException)) {
      exception = new InternalServerErrorException();
    }

    res.status((exception as HttpException).getStatus()).json(response);
  }
}
