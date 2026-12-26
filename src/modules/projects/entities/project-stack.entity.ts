import { Stack } from "src/modules/stacks/entities/stack.entity";
import {
  BaseEntity,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Project } from "./project.entity";

@Entity()
export class ProjectStack extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Project, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  project: Project;

  @ManyToOne(() => Stack, (stack) => stack.stackProjects, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  stack: Stack;
}
