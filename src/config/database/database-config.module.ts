import { Module } from "@nestjs/common";
import { MysqlConfigService } from "./mysql/mysql-config.service";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useClass: MysqlConfigService,
    }),
  ],
})
export class DatabaseConfigModule {}
