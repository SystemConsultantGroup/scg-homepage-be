import { ProjectStack } from "src/modules/projects/entities/project-stack.entity";
import { UserStack } from "src/modules/users/entities/user-stack.entity";
import {
  BaseEntity,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Stack extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => UserStack, (userStack) => userStack.stack)
  stackUsers: UserStack[];

  @OneToMany(() => ProjectStack, (projectStack) => projectStack.stack)
  stackProjects: ProjectStack[];
}
