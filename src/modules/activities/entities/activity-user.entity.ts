import { User } from "src/modules/users/entities/user.entity";
import {
  BaseEntity,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Activity } from "./activity.entity";

@Entity()
export class ActivityUser extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  user: User;

  @ManyToOne(() => Activity, (activity) => activity.activityUsers, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  activity: Activity;
}
