import { Photo } from "src/modules/photos/entities/photos.entity";
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { UserPosition, UserStatus } from "../enums/user.enum";
import { Link } from "./link.entity";
import { UserMajor } from "./user-major.entity";
import { UserStack } from "./user-stack.entity";

@Entity()
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true, unique: true })
  gitlabId: number;

  @Column({ nullable: true })
  email: string;

  @Column()
  password: string;

  @Column()
  generation: number;

  // @Column({ nullable: true })
  // content: string;

  @Column({ nullable: true })
  introduction?: string; // 한 줄 소개

  @Column({ type: "enum", enum: UserPosition })
  position: UserPosition;

  @Column({ type: "enum", enum: UserStatus })
  status: UserStatus;

  @Column({ default: false })
  isPrivate: boolean;

  @Column()
  isActive: boolean;

  @Column()
  isAdvisory: boolean;

  @Column({ nullable: true })
  githubId: string;

  @OneToOne(() => Photo, { onDelete: "SET NULL" })
  @JoinColumn()
  photo: Photo;

  @OneToMany(() => Link, (link) => link.user)
  links: Link[];

  @OneToMany(() => UserMajor, (userMajor) => userMajor.user)
  userMajors: UserMajor[];

  @OneToMany(() => UserStack, (userStack) => userStack.user)
  userStacks: UserStack[];
}
