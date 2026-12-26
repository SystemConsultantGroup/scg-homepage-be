import {
  Body,
  Controller,
  Delete,
  Param,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { AdminSessionGuard } from "../../common/guards/admin-session.guard";
import { PhotoDto } from "./dtos/photo.dto";
import { PhotosService } from "./photos.service";

@Controller("photos")
@UseGuards(AdminSessionGuard)
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @Post()
  @UseInterceptors(FileInterceptor("photo"))
  async uploadPhoto(
    @Body() photoDto: PhotoDto,
    @UploadedFile(ParseFilePipe) uploadedFile: Express.Multer.File
  ) {
    return this.photosService.uploadPhoto(photoDto, uploadedFile);
  }

  @Delete(":key")
  async deletePhoto(@Param("key") key: string) {
    await this.photosService.deletePhoto(key);
  }
}
