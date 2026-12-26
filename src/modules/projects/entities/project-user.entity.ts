import { User } from "src/modules/users/entities/user.entity";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { UserRole } from "../enums/project.enum";
import { Project } from "./project.entity";

@Entity()
export class ProjectUser extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "enum", enum: UserRole })
  role: UserRole;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  user: User;

  @ManyToOne(() => Project, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  project: Project;
}
