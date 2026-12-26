import { Stack } from "src/modules/stacks/entities/stack.entity";
import {
  BaseEntity,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./user.entity";

@Entity()
@Index(["user", "stack"], { unique: true })
export class UserStack extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.userStacks, { onDelete: "CASCADE" })
  @JoinColumn()
  user: User;

  @ManyToOne(() => Stack, (stack) => stack.stackUsers, { onDelete: "CASCADE" })
  @JoinColumn()
  stack: Stack;
}
