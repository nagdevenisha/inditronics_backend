import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
  JoinColumn,
  Unique,
} from "typeorm";
import { User } from "./user";
import { Team } from "./teams";

export enum TeamMemberRole {
  TEAMLEAD = "TEAMLEAD",
  QA = "QA",
  ANNOTATOR = "ANNOTATOR",
}

@Entity("team_members")
export class TeamMember {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Team, (team) => team.members, { onDelete: "CASCADE" })
  @JoinColumn({ name: "team_id" })
  team!: Team;

  @ManyToOne(() => User, (user) => user.teamMemberships, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  // team specific role
  @Column({ type: "enum", enum: TeamMemberRole})
  memberRole!: TeamMemberRole;

  @CreateDateColumn()
  addedAt!: Date;
}
