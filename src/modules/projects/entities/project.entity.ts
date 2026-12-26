import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ProjectClient, ProjectStatus } from "../enums/project.enum";
import { ProjectStack } from "./project-stack.entity";
import { ProjectUser } from "./project-user.entity";
import { Photo } from "src/modules/photos/entities/photos.entity";

@Entity()
export class Project extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: "date" })
  startDate: Date;

  @Column({ type: "date", nullable: true })
  endDate: Date;

  @Column({ nullable: true })
  content: string;

  @Column({ nullable: true })
  url: string;

  @Column({ type: "enum", enum: ProjectStatus })
  status: ProjectStatus;

  @Column({ default: false })
  isPrivate: boolean;

  @Column({ type: "enum", enum: ProjectClient })
  client: ProjectClient;

  @OneToOne(() => Photo, { onDelete: "SET NULL" })
  @JoinColumn()
  photo: Photo;

  @OneToMany(() => ProjectStack, (projectStack) => projectStack.project)
  projectStacks: ProjectStack[];

  @OneToMany(() => ProjectUser, (projectUser) => projectUser.project)
  projectUsers: ProjectUser[];
}
