import {
  BaseEntity,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { LinkType } from "../enums/link.enum";
import { User } from "./user.entity";

@Entity()
@Index(["user", "type"], { unique: true })
export class Link extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  url: string;

  @Column({ type: "enum", enum: LinkType })
  type: LinkType;

  @ManyToOne(() => User, (user) => user.links)
  @JoinColumn()
  user: User;
}
