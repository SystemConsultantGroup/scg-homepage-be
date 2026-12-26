import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";

const SCG_ORGANIZATION_ID = Number(process.env.SCG_ORGANIZATION_ID);

@Entity()
export class Contribution extends BaseEntity {
  @PrimaryColumn({ unique: true, type: "bigint" })
  gitlabId: number;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  @JoinColumn()
  user: User;

  // Organization Name 대신 Organization ID를 저장하는 이유는, 드물지만 name이 변경될 수 있기 때문입니다.
  @Column({ default: SCG_ORGANIZATION_ID })
  organizationId: number;

  @Column()
  createdAt: Date;
}
