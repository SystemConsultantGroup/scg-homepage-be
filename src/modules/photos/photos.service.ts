import { PhotoType } from "./enums/photo.enum";
import { Injectable } from "@nestjs/common";
import { MinioClientService } from "src/config/file/minio/minio-client.service";
import { DataSource } from "typeorm";
import { v1 } from "uuid";
import { PhotoDto } from "./dtos/photo.dto";
import { Photo } from "./entities/photos.entity";
import { User } from "../users/entities/user.entity";
import { Project } from "../projects/entities/project.entity";
import { EntityNotFoundException } from "src/common/exceptions/entity-not-found.exception";

@Injectable()
export class PhotosService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly minioClientService: MinioClientService
  ) {}

  async uploadPhoto(photoDto: PhotoDto, uploadedFile: Express.Multer.File) {
    return await this.dataSource.transaction(async (manager) => {
      const createdAt = new Date();
      const key = v1();

      const photo = await manager.create(Photo, {
        key,
        name: uploadedFile.originalname,
        createdAt,
      });

      if (photoDto.type) {
        await manager.save(photo);
      }

      await this.minioClientService.uploadFile(
        key,
        uploadedFile.buffer,
        uploadedFile.size,
        uploadedFile.originalname,
        uploadedFile.mimetype,
        createdAt
      );

      if (photoDto.type === PhotoType.USER) {
        const user = await manager.findOneBy(User, { id: photoDto.id });
        if (!user) {
          throw new EntityNotFoundException(photoDto.id, User);
        }
        user.photo = photo;
        await manager.save(user);
      } else if (photoDto.type === PhotoType.PROJECT) {
        const project = await manager.findOneBy(Project, { id: photoDto.id });
        if (!project) {
          throw new EntityNotFoundException(photoDto.id, Project);
        }
        project.photo = photo;
        await manager.save(project);
      }

      return photo;
    });
  }

  async deletePhoto(key: string) {
    return await this.dataSource.transaction(async (manager) => {
      const photo = await manager.findOneBy(Photo, { key });
      if (!photo) {
        throw new EntityNotFoundException(key, Photo);
      }

      await manager.delete(Photo, { id: photo.id });
      await this.minioClientService.removeFile(key);
    });
  }
}
