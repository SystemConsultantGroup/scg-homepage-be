import { Photo } from "src/modules/photos/entities/photos.entity";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Category extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToOne(() => Photo, {
    onDelete: "SET NULL",
  })
  @JoinColumn()
  photo: Photo;
}
