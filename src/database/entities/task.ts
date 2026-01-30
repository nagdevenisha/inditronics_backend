import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Team } from "./teams";
import { User } from "./user";
import { TaskAudioFolder } from "./taskaudiofolder";

export enum TaskStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

@Entity("tasks")
export class Task {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Team, (team) => team.tasks, { onDelete: "CASCADE" })
  @JoinColumn({ name: "team_id" })
  team!: Team;

  @Column({ type: "varchar", length: 80 })
  city!: string;

  @Column({ type: "varchar", length: 80 })
  station!: string;

  @Column({ type: "date" })
  taskDate!: string;

  @ManyToOne(() => User, (user) => user.assignedTasksByMe, { nullable: true })
  @JoinColumn({ name: "assigned_by" })
  assignedBy!: User;

  @Column({ type: "uuid", nullable: true })
  assigned_by!: string;

  @ManyToOne(() => User, (user) => user.assignedTasksToMe, { nullable: true })
  @JoinColumn({ name: "assigned_to" })
  assignedTo!: User;

  @Column({ type: "uuid", nullable: true })
  assigned_to!: string;

  @OneToMany(() => TaskAudioFolder, (f) => f.task)
  audioFolders!: TaskAudioFolder[];

  @Column({ type: "varchar", nullable: true })
  mergedAudioS3!: string;

  @Column({ type: "enum", enum: TaskStatus, default: TaskStatus.PENDING })
  status!: TaskStatus;

  @Column({ type: "int", default: 24 })
  totalHoursExpected!: number;

  @Column({ type: "jsonb", nullable: true })
  missingHours!: number[];

  @Column({ type: "int", nullable: true })
  startHour!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
