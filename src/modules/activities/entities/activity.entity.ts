import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ActivityUser } from "./activity-user.entity";
import { Category } from "../../categories/entites/category.entity";

@Entity()
export class Activity extends BaseEntity {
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

  @Column({ default: false })
  isPrivate: boolean;

  @ManyToOne(() => Category)
  @JoinColumn()
  category: Category;

  @OneToMany(() => ActivityUser, (activityUser) => activityUser.activity)
  activityUsers: ActivityUser[];
}
