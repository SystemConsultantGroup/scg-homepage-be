import { Module } from "@nestjs/common";
import { FileConfigModule } from "src/config/file/file-config.module";
import { PhotosController } from "./photos.controller";
import { PhotosService } from "./photos.service";

@Module({
  imports: [FileConfigModule],
  controllers: [PhotosController],
  providers: [PhotosService],
})
export class PhotosModule {}
