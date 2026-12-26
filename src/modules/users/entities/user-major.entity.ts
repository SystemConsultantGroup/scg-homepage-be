import { Major } from "src/modules/majors/entities/major.entity";
import {
  BaseEntity,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./user.entity";

@Entity()
@Index(["user", "major"], { unique: true })
export class UserMajor extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  isMajor: boolean;

  @ManyToOne(() => User, (user) => user.userMajors, { onDelete: "CASCADE" })
  @JoinColumn()
  user: User;

  @ManyToOne(() => Major, { onDelete: "CASCADE" })
  @JoinColumn()
  major: Major;
}
