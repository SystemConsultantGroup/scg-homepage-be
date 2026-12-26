import { Module } from "@nestjs/common";
import { MinioClientModule } from "./minio/minio-config.module";

@Module({
  imports: [MinioClientModule],
  exports: [MinioClientModule],
})
export class FileConfigModule {}
